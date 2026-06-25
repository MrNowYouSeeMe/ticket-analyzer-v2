# Ticket Analyzer

Minimal full-stack app for support ticket sentiment analysis.

Stack:
- React + Vite frontend
- FastAPI backend
- PostgreSQL database
- Hugging Face sentiment model
- Docker Compose

Run locally:
docker compose up --build

Frontend:
http://localhost:3000

Backend health:
http://localhost:8000/health

API:
GET /health
POST /tickets
GET /tickets
