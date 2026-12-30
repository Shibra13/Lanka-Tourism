from typing import Literal
from pydantic import BaseModel, ConfigDict, Field

SESSION_PATTERN = r"^[A-Za-z0-9-]{16,64}$"
Budget = Literal["low", "medium", "high"]

class Destination(BaseModel):
    id: str
    name: str
    district: str
    categories: list[str]
    budget: Budget
    description: str
    best_time: str

class ChatRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    session_id: str = Field(pattern=SESSION_PATTERN)
    message: str = Field(min_length=1, max_length=1000)

class Message(BaseModel):
    role: Literal["user", "assistant"]
    content: str

class ChatResponse(BaseModel):
    reply: str
    destinations: list[Destination]

class History(BaseModel):
    session_id: str
    messages: list[Message]
