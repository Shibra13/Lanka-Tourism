# Sri Lanka Tourism Chatbot

## Structure
    backend/   app/{main,ai,recommender,schemas,db}.py  data/destinations.json  requirements.txt  .env.example
    frontend/  src/{app,components,services,types}  package.json  .env.local.example

## Prerequisites
Python 3.10+, Node.js 20.9+, an OpenAI API key.
Destinations live in `backend/data/destinations.json`. Chat history is saved to `backend/data/chat.db`, created automatically.

## Backend (terminal 1)
    cd backend
    python -m venv .venv
    source .venv/bin/activate      # Windows: .venv\Scripts\activate
    pip install -r requirements.txt
    cp .env.example .env           # set OPENAI_API_KEY
    uvicorn app.main:app --reload --port 8000
API docs: http://localhost:8000/docs

## Frontend (terminal 2)
    cd frontend
    npm install
    cp .env.local.example .env.local
    npm run dev
Open http://localhost:3000

## Before production
- Add authentication and tie session IDs to users (anyone holding an ID can read its history).
- Rate-limit POST /api/chat to control OpenAI cost.
- Expire old messages, and verify the sample destination data.
- To embed in a larger platform, reuse `ChatWindow` and point `NEXT_PUBLIC_API_URL` at the API.
