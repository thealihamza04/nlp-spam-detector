import logging
import os
import re
from typing import Dict, List
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import joblib

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("spam-detector-api")

# Initialize FastAPI
app = FastAPI(
    title="Spam Detector Serverless API",
    description="An AI-powered service utilizing a Naive Bayes classifier to identify spam messages.",
    version="1.0.0",
    docs_url="/api/docs",
    openapi_url="/api/openapi.json"
)

# Enable CORS for local dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Cache model & vectorizer in-memory (global scope for hot-start performance on serverless runtimes)
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(CURRENT_DIR, "spam_model.pkl")
VECTORIZER_PATH = os.path.join(CURRENT_DIR, "vectorizer.pkl")

model = None
vectorizer = None

def load_ml_assets():
    """
    Lazy load and cache model/vectorizer to optimize serverless cold start durations.
    """
    global model, vectorizer
    if model is None or vectorizer is None:
        try:
            logger.info(f"Loading ML assets from local dir: {CURRENT_DIR}")
            model = joblib.load(MODEL_PATH)
            vectorizer = joblib.load(VECTORIZER_PATH)
            logger.info("Successfully loaded and cached spam classifier model & vectorizer.")
        except Exception as e:
            logger.critical(f"ML Asset initialization error: {e}")
            raise RuntimeError(f"Engine assets are missing or corrupted: {e}")

# Pre-load on script execution to benefit from Vercel's active container instantiation
try:
    load_ml_assets()
except Exception:
    pass

def extract_detected_keywords(text: str, is_spam: bool, top_n: int = 4) -> List[str]:
    """
    Extract the strongest predictive words from the text relative to the predicted class.
    Uses log-likelihood ratios from the trained Naive Bayes classifier.
    """
    global model, vectorizer
    if model is None or vectorizer is None:
        return []
    
    # Clean and extract alphabetical tokens of length >= 3
    words = re.findall(r'\b[a-zA-Z]{3,}\b', text.lower())
    unique_words = list(set(words))
    
    vocab = vectorizer.vocabulary_
    keyword_scores = []
    
    for word in unique_words:
        if word in vocab:
            idx = vocab[word]
            if is_spam:
                # Log-ratio of word likelihood under Spam vs Ham class
                score = model.feature_log_prob_[1][idx] - model.feature_log_prob_[0][idx]
            else:
                # Log-ratio of word likelihood under Ham vs Spam class
                score = model.feature_log_prob_[0][idx] - model.feature_log_prob_[1][idx]
                
            if score > 0:
                keyword_scores.append((word, score))
                
    # Sort descending by predictive impact
    keyword_scores.sort(key=lambda x: x[1], reverse=True)
    return [word for word, score in keyword_scores[:top_n]]

# Request/Response Schemas
class MessageInput(BaseModel):
    message: str = Field(..., min_length=1, description="Message text content to evaluate.")

class PredictionResponse(BaseModel):
    prediction: str = Field(..., description="Classification result ('Spam' or 'Not Spam').")
    confidence: float = Field(..., description="Classification confidence percentage.")
    spam_probability: float = Field(..., description="Spam probability percentage (0% to 100%).")
    keywords: List[str] = Field(..., description="Strongest text features contributing to the result.")
    success: bool = Field(..., description="Action success indicator.")

class HealthResponse(BaseModel):
    status: str = Field(..., description="Server status report.")
    model_loaded: bool = Field(..., description="ML classification engine ready status.")

# Endpoints
@app.get("/api/health", response_model=HealthResponse, status_code=status.HTTP_200_OK)
def health_check() -> Dict:
    """
    System status endpoint indicating server health and ML engine load status.
    """
    try:
        load_ml_assets()
        is_loaded = model is not None and vectorizer is not None
    except Exception:
        is_loaded = False
        
    return {
        "status": "healthy" if is_loaded else "degraded",
        "model_loaded": is_loaded
    }

@app.post("/api/predict", response_model=PredictionResponse, status_code=status.HTTP_200_OK)
def predict(data: MessageInput) -> Dict:
    """
    Spam categorization route utilizing Naive Bayes text vectorization checks.
    """
    try:
        load_ml_assets()
    except Exception as e:
        logger.error(f"Assets load failure on evaluation request: {e}")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Machine learning prediction engine is currently offline."
        )

    try:
        # Run classification pipeline
        transformed_message = vectorizer.transform([data.message])
        prediction = model.predict(transformed_message)[0]
        
        # Calculate probabilities using predict_proba
        probabilities = model.predict_proba(transformed_message)[0]
        prob_ham = float(probabilities[0])
        prob_spam = float(probabilities[1])
        
        is_spam_result = (prediction == 1)
        result_label = "Spam" if is_spam_result else "Not Spam"
        
        # Confidence is the probability of the predicted class
        confidence_val = prob_spam if is_spam_result else prob_ham
        confidence_pct = round(confidence_val * 100, 2)
        spam_prob_pct = round(prob_spam * 100, 2)
        
        # Extract keywords that support this classification
        keywords = extract_detected_keywords(data.message, is_spam_result)
        
        logger.info(f"Analyzed input. Result: {result_label} | Conf: {confidence_pct}% | Spam Prob: {spam_prob_pct}% | Keywords: {keywords}")
        return {
            "prediction": result_label,
            "confidence": confidence_pct,
            "spam_probability": spam_prob_pct,
            "keywords": keywords,
            "success": True
        }
    except Exception as error:
        logger.error(f"Error during classification pipeline runtime: {error}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Internal pipeline evaluation error: {str(error)}"
        )
