import logging
import os
import sys
from typing import Dict
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import joblib

# ==========================================
# Logging Configuration
# ==========================================
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
    handlers=[logging.StreamHandler(sys.stdout)]
)
logger = logging.getLogger("spam-detector-backend")

# ==========================================
# FastAPI Application Config
# ==========================================
app = FastAPI(
    title="Spam Detector API",
    description="An AI-powered service using a Naive Bayes classifier to identify spam messages.",
    version="1.0.0"
)

# CORS configuration
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================================
# ML Model & Vectorizer Loading
# ==========================================
MODEL_PATH = "spam_model.pkl"
VECTORIZER_PATH = "vectorizer.pkl"

model = None
vectorizer = None

try:
    if not os.path.exists(MODEL_PATH) or not os.path.exists(VECTORIZER_PATH):
        raise FileNotFoundError("Classifier model or vectorizer binaries are missing.")
    
    logger.info("Loading Spam Classification model and vectorizer...")
    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VECTORIZER_PATH)
    logger.info("Successfully loaded ML model & vectorizer.")
except Exception as e:
    logger.critical(f"Critical error during startup sequence: {e}")
    # We do not call sys.exit here, so the server can run and return proper error responses on endpoints

# ==========================================
# Schemas
# ==========================================
class MessageInput(BaseModel):
    message: str = Field(
        ..., 
        description="The message text content to analyze for spam.", 
        min_length=1,
        examples=["URGENT! Call 09051111 immediately to claim your free £2000 cash prize."]
    )

class PredictionResponse(BaseModel):
    prediction: str = Field(..., description="The classification result: 'Spam' or 'Not Spam'.")
    success: bool = Field(..., description="Indicates whether the prediction completed successfully.")

class HealthResponse(BaseModel):
    status: str = Field(..., description="Health status of the API server.")
    model_loaded: bool = Field(..., description="Status of the classification engine.")

# ==========================================
# API Endpoints
# ==========================================

@app.get("/health", response_model=HealthResponse, status_code=status.HTTP_200_OK)
def health_check() -> Dict:
    """
    Checks the status of the server and verifies that the ML model binaries are fully loaded.
    """
    is_loaded = model is not None and vectorizer is not None
    return {
        "status": "healthy" if is_loaded else "degraded",
        "model_loaded": is_loaded
    }

@app.post("/predict", response_model=PredictionResponse, status_code=status.HTTP_200_OK)
def predict(data: MessageInput) -> Dict:
    """
    Analyzes message content and returns whether it is classified as 'Spam' or 'Not Spam'.
    """
    global model, vectorizer
    
    if model is None or vectorizer is None:
        logger.error("Prediction requested, but ML model assets are not loaded.")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Machine learning classifier is currently unavailable. Please verify model assets."
        )

    try:
        # Vectorize input text
        transformed_message = vectorizer.transform([data.message])

        # Predict using Naive Bayes classifier
        prediction = model.predict(transformed_message)[0]

        # Map prediction integer to user-friendly label
        result_label = "Spam" if prediction == 1 else "Not Spam"
        
        logger.info(f"Analyzed message. Classification result: {result_label}")
        return {
            "prediction": result_label,
            "success": True
        }

    except Exception as error:
        logger.error(f"Error occurred during message prediction: {error}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected error occurred during analysis: {str(error)}"
        )