from fastapi import FastAPI
from pydantic import BaseModel
from sqlalchemy import create_engine, Column, Integer, String, Text, Float, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime
from transformers import pipeline
import os

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:postgres@db:5432/ticket_db"
)

MODEL_NAME = os.getenv(
    "MODEL_NAME",
    "distilbert-base-uncased-finetuned-sst-2-english"
)

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class Ticket(Base):
    __tablename__ = "tickets"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    message = Column(Text, nullable=False)
    category = Column(String, nullable=True)
    sentiment = Column(String, nullable=False)
    confidence = Column(Float, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

Base.metadata.create_all(bind=engine)

sentiment_analyzer = pipeline("sentiment-analysis", model=MODEL_NAME)

app = FastAPI()

class TicketCreate(BaseModel):
    title: str
    message: str
    category: str | None = None

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/tickets")
def create_ticket(ticket: TicketCreate):
    result = sentiment_analyzer(ticket.message)[0]

    db = SessionLocal()

    new_ticket = Ticket(
        title=ticket.title,
        message=ticket.message,
        category=ticket.category,
        sentiment=result["label"],
        confidence=float(result["score"])
    )

    db.add(new_ticket)
    db.commit()
    db.refresh(new_ticket)

    response = {
        "id": new_ticket.id,
        "title": new_ticket.title,
        "message": new_ticket.message,
        "category": new_ticket.category,
        "sentiment": new_ticket.sentiment,
        "confidence": new_ticket.confidence,
        "created_at": new_ticket.created_at.isoformat()
    }

    db.close()
    return response

@app.get("/tickets")
def get_tickets():
    db = SessionLocal()
    tickets = db.query(Ticket).order_by(Ticket.id.desc()).all()

    response = []
    for t in tickets:
        response.append({
            "id": t.id,
            "title": t.title,
            "message": t.message,
            "category": t.category,
            "sentiment": t.sentiment,
            "confidence": t.confidence,
            "created_at": t.created_at.isoformat()
        })

    db.close()
    return response
