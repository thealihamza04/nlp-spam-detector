# NLP Spam Detector

Production-style NLP spam detection system built with TF-IDF, Naive Bayes, Next.js, and Vercel Serverless Functions.

---

# Demo Preview

![Demo](./demo.gif)

---

# Architecture

![Architecture](./architecture.png)

---

# Overview

NLP Spam Detector is a complete end-to-end machine learning application that classifies SMS/text messages as:

- Spam
- Not Spam

The project uses:

- TF-IDF Vectorization for NLP preprocessing
- Multinomial Naive Bayes for classification
- Next.js for frontend and server-side inference
- Vercel Serverless Functions for deployment

Unlike traditional architectures that require separate backend hosting, this project performs machine learning inference directly inside a Next.js API route deployed on Vercel.

This creates a lightweight, production-style AI application architecture without requiring a dedicated backend server.

---

# Features

- Real-time spam detection
- NLP text preprocessing
- TF-IDF vectorization
- Naive Bayes classification
- Next.js frontend UI
- Serverless ML inference
- Vercel deployment
- Confidence score support
- Lightweight architecture
- Modern responsive UI

---

# Tech Stack

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

## Machine Learning

- Scikit-learn
- TF-IDF Vectorizer
- Multinomial Naive Bayes
- Joblib

## Deployment

- Vercel
- Vercel Serverless Functions

---

# Updated Architecture

```text
User / Browser
       ↓
Next.js Frontend
       ↓
/api/predict
       ↓
TF-IDF Vectorizer
       ↓
Naive Bayes Model
       ↓
Prediction Response
```

---

# Project Structure

```text
nlp-spam-detector/
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   └── api/
│   │       └── predict/
│   │
│   ├── spam_model.pkl
│   ├── vectorizer.pkl
│   ├── package.json
│   └── next.config.ts
│
├── notebooks/
│   └── spam_detector_training.ipynb
│
├── architecture.png
├── demo.gif
├── README.md
└── LICENSE
```

---

# Machine Learning Workflow

## 1. Dataset Importing

The SMS spam dataset was imported into Google Colab using pandas.

## 2. Label Encoding

Text labels were converted into numerical values:

```python
ham = 0
spam = 1
```

## 3. Train-Test Split

The dataset was divided into:

- 80% training data
- 20% testing data

## 4. TF-IDF Vectorization

Messages were converted into numerical vectors using:

- Term Frequency
- Inverse Document Frequency

## 5. Model Training

A Multinomial Naive Bayes classifier was trained on the vectorized dataset.

## 6. Accuracy Testing

The model achieved approximately:

```text
96% - 98% accuracy
```

## 7. Model Serialization

The trained model and vectorizer were exported using Joblib:

```python
joblib.dump(model, 'spam_model.pkl')
joblib.dump(vectorizer, 'vectorizer.pkl')
```

---

# Serverless ML Inference

The application performs inference directly inside a Next.js API route.

Prediction flow:

1. User enters message
2. Frontend sends request to `/api/predict`
3. Serverless function loads model and vectorizer
4. Message is vectorized using TF-IDF
5. Naive Bayes model predicts spam probability
6. Prediction response is returned to frontend

This architecture removes the need for:

- separate backend hosting
- CORS handling
- external API deployment
- dedicated Python servers

---

# API Endpoint

## POST `/api/predict`

### Request

```json
{
  "message": "Congratulations! You won a free iPhone"
}
```

### Response

```json
{
  "prediction": "Spam",
  "confidence": "97%"
}
```

---

# Local Development

## 1. Clone Repository

```bash
git clone https://github.com/thealihamza04/nlp-spam-detector.git
```

---

## 2. Navigate to Frontend

```bash
cd nlp-spam-detector/frontend
```

---

## 3. Create Python Virtual Environment

```bash
python3 -m venv venv
```

---

## 4. Activate Virtual Environment

### Linux / Ubuntu / macOS

```bash
source venv/bin/activate
```

### Windows

```bash
venv\Scripts\activate
```

---

## 5. Install Python Dependencies

```bash
pip install -r api/requirements.txt
```

---

## 6. Install Node.js Dependencies

```bash
npm install
```

---

## 7. Run Development Server

```bash
npm run dev
```

---

## Application URLs

### Frontend

```text
http://localhost:3000
```

### Python API

```text
http://127.0.0.1:8000/api/predict
```

---

## Important Notes

- The project uses a hybrid architecture:
  - Next.js frontend
  - Python serverless-style ML inference

- `npm run dev` starts:
  - Next.js frontend
  - Python inference server

- Ensure the virtual environment is activated before running the project.

- The Python API depends on:
  - scikit-learn
  - numpy
  - joblib
  - uvicorn

- If prediction requests fail locally, ensure:
  - the virtual environment is activated
  - Python dependencies are installed correctly
  - `uvicorn` exists inside the virtual environment

---

# Deployment

The entire application is deployed directly on:

- Vercel

No separate backend service is required.

The ML inference logic runs using:

- Vercel Serverless Functions

This creates a lightweight and scalable production architecture.

---

# Challenges Faced

During development, several real-world engineering issues were encountered and solved:

- Virtual environment setup on Ubuntu
- Git submodule issue inside frontend folder
- VS Code interpreter configuration
- Model serialization and loading
- Frontend-backend integration
- CORS handling
- Deployment architecture optimization
- Migrating FastAPI inference into Next.js serverless functions

---

# Future Improvements

Possible future upgrades:

- Better confidence visualization
- Spam probability meter
- Suspicious keyword highlighting
- Transformer-based NLP models
- User authentication
- Message history
- Database integration
- Docker containerization
- Multi-language spam detection

---

# Learning Outcomes

This project helped strengthen understanding of:

- Natural Language Processing (NLP)
- TF-IDF Vectorization
- Naive Bayes Classification
- Serverless inference architecture
- Next.js API routes
- Vercel deployment workflow
- Model serialization
- Linux development workflow
- Full-stack AI application architecture
- Git submodule debugging

---

# Author

Ali Hamza

GitHub:

https://github.com/thealihamza04

---

# License

This project is open-source and available under the MIT License.

