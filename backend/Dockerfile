FROM python:3.11-slim

WORKDIR /app

ENV HF_HOME=/opt/hf-cache
ENV MODEL_NAME=distilbert-base-uncased-finetuned-sst-2-english

COPY requirements.txt .

RUN pip install --no-cache-dir --timeout 1000 --retries 10 torch --index-url https://download.pytorch.org/whl/cpu

RUN pip install --no-cache-dir --timeout 1000 --retries 10 -r requirements.txt

RUN python -c "from transformers import pipeline; import os; pipeline('sentiment-analysis', model=os.environ['MODEL_NAME'])"

COPY app ./app

ENV TRANSFORMERS_OFFLINE=1

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
