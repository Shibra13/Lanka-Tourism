import logging, os
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, Path, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from openai import OpenAIError
import sqlite3
from .ai import generate_reply
from .db import clear_history, init_db, load_destinations, load_history, save_turn
from .recommender import find_relevant
from .schemas import SESSION_PATTERN, Budget, ChatRequest, ChatResponse, Destination, History

log = logging.getLogger("lanka")

@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    yield

app = FastAPI(title="Sri Lanka Tourism Chatbot API", lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:3000").split(","),
                   allow_methods=["GET", "POST", "DELETE"], allow_headers=["Content-Type"])

@app.exception_handler(sqlite3.Error)
@app.exception_handler(OSError)
@app.exception_handler(ValueError)
async def data_error(_: Request, exc: Exception):
    log.error("Data error: %s", exc)
    return JSONResponse({"detail": "Travel data is unavailable. Try again shortly."}, status_code=503)

SessionId = Path(pattern=SESSION_PATTERN)

@app.post("/api/chat", response_model=ChatResponse)
async def chat(body: ChatRequest):
    history = load_history(body.session_id, 10)
    places = find_relevant(body.message, [m["content"] for m in history if m["role"] == "user"])
    try:
        reply = await generate_reply(history, body.message, places)
    except (OpenAIError, RuntimeError) as exc:
        log.error("AI error: %s", exc)
        raise HTTPException(502, "The travel guide could not answer just now. Please try again.")
    save_turn(body.session_id, body.message, reply)
    return {"reply": reply, "destinations": places}

@app.get("/api/destinations", response_model=list[Destination])
async def list_destinations(category: str | None = None, district: str | None = None, budget: Budget | None = None):
    return [d for d in load_destinations()
            if (not category or category in d["categories"])
            and (not district or d["district"] == district)
            and (not budget or d["budget"] == budget)]

@app.get("/api/destinations/{id}", response_model=Destination)
async def get_destination(id: str):
    for d in load_destinations():
        if d["id"] == id:
            return d
    raise HTTPException(404, "Destination not found")

@app.get("/api/chat/history/{session_id}", response_model=History)
async def get_history(session_id: str = SessionId):
    return {"session_id": session_id, "messages": load_history(session_id, 200)}

@app.delete("/api/chat/history/{session_id}", status_code=204)
async def delete_history(session_id: str = SessionId):
    clear_history(session_id)
