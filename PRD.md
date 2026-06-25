# Ticket Analyzer PRD

User submits a support ticket with title, message, and optional category.

Backend analyzes sentiment using Hugging Face model, saves the ticket in PostgreSQL, and frontend displays ticket history.

Acceptance criteria:
- Frontend opens
- GET /health returns ok
- User can submit ticket
- Backend analyzes sentiment
- Ticket saves in PostgreSQL
- Refreshing page still shows tickets
