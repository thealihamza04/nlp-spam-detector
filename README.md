# NLP Spam Detector

Production-style NLP spam detection system built with TF-IDF, Naive Bayes, FastAPI, and Next.js.

---

## Overview

This project is a complete end-to-end spam message detection application that classifies SMS/text messages as:

- Spam
- Not Spam

The application uses:

- TF-IDF Vectorization for text preprocessing
- Multinomial Naive Bayes for machine learning classification
- FastAPI for backend API development
- Next.js for frontend UI

The goal of this project was to understand and implement the complete ML workflow including:

- Dataset preprocessing
- Label encoding
- Train-test splitting
- Text vectorization
- Model training
- Model serialization
- Backend integration
- Frontend integration
- Real-time predictions

---

# Architecture

![Architecture](./architecture.png)

---

# Demo

![Demo](./demo.gif)

---

# Tech Stack

## Machine Learning

- Scikit-learn
- TF-IDF Vectorizer
- Multinomial Naive Bayes
- Joblib

## Backend

- FastAPI
- Uvicorn
- Python

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

---

# Features

- Real-time spam detection
- NLP text preprocessing
- TF-IDF vectorization
- Machine learning classification
- FastAPI REST API
- Modern Next.js frontend
- Responsive UI
- CORS handling
- Model serialization using `.pkl`

---

# Project Structure

```text
nlp-spam-detector/
│
├── backend/
│   ├── venv/
│   ├── app.py
│   ├── spam_model.pkl
│   ├── vectorizer.pkl
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── next.config.ts
│
├── notebooks/
│   └── spam_detector_training.ipynb
│
├── architecture.png
├── demo.gif
└── README.md
```

---

# Machine Learning Workflow

## 1. Dataset Importing

The SMS spam dataset was imported directly into Google Colab using pandas.

## 2. Label Encoding

Text labels were converted into numeric values:

```python
ham = 0
spam = 1
```

## 3. Train-Test Split

The dataset was divided into:

- 80% training data
- 20% testing data

## 4. TF-IDF Vectorization

Text messages were converted into numerical vectors using:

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

# Backend Setup

## Navigate to Backend

```bash
cd backend
```

## Create Virtual Environment

```bash
python3 -m venv venv
```

## Activate Virtual Environment

```bash
source venv/bin/activate
```

## Install Dependencies

```bash
pip install fastapi uvicorn scikit-learn joblib
```

## Configure Environment Variables

Create your local `.env` file from the template:

```bash
cp .env.example .env
```

## Run Backend

```bash
uvicorn app:app --reload
```

Backend will run on:

```text
http://127.0.0.1:8000
```

Swagger docs:

```text
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

## Navigate to Frontend

```bash
cd frontend
```

## Install Dependencies

```bash
npm install
```

## Configure Environment Variables

Create your local `.env` file from the template:

```bash
cp .env.example .env
```

## Run Frontend

```bash
npm run dev
```

Frontend will run on:

```text
http://localhost:3000
```

---

# API Endpoint

## POST `/predict`

### Request

```json
{
  "message": "Congratulations! You won a free iPhone"
}
```

### Response

```json
{
  "prediction": "Spam"
}
```

---

# CORS Configuration

Since the frontend and backend run on different ports:

- Frontend → `localhost:3000`
- Backend → `localhost:8000`

CORS middleware was added in FastAPI to allow cross-origin requests.

---

# Challenges Faced

During development, several issues were encountered and resolved:

- Virtual environment setup on Ubuntu
- VS Code interpreter configuration
- FastAPI package detection issues
- CORS preflight request errors
- Model serialization and loading
- Frontend-backend integration

---

# Future Improvements

Possible future upgrades:

- Confidence score prediction
- User authentication
- Message history
- Transformer-based NLP models
- Docker containerization
- Deployment automation
- Database integration
- Multi-language spam detection

---

# Deployment Plan

## Frontend

Deploy on:

- Vercel

## Backend

Deploy on:

- Render

---

# Learning Outcomes

This project helped strengthen understanding of:

- Natural Language Processing (NLP)
- TF-IDF Vectorization
- Naive Bayes Classification
- FastAPI backend development
- Next.js frontend development
- API communication
- CORS handling
- Model serialization
- Linux development workflow
- Full-stack AI application architecture

---

# Author

Ali Hamza

GitHub: https://github.com/thealihamza04

---

# License

This project is open-source and available under the MIT License.

