import json
import sqlite3
from contextlib import closing
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data"

def load_destinations() -> list[dict]:
    # Read on each call, so edits to the file apply without a restart
    return json.loads((DATA / "destinations.json").read_text(encoding="utf-8"))

def run(sql: str, rows: list[tuple]) -> None:
    with closing(sqlite3.connect(DATA / "chat.db", timeout=10)) as con, con:
        con.executemany(sql, rows)

def init_db() -> None:
    run("""CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT, session_id TEXT NOT NULL,
        role TEXT NOT NULL, content TEXT NOT NULL)""", [()])
    run("CREATE INDEX IF NOT EXISTS idx_session ON messages (session_id, id)", [()])

def load_history(session_id: str, limit: int) -> list[dict]:
    with closing(sqlite3.connect(DATA / "chat.db", timeout=10)) as con:
        rows = con.execute("SELECT role, content FROM messages WHERE session_id = ? ORDER BY id DESC LIMIT ?",
                           (session_id, limit)).fetchall()
    return [{"role": r, "content": c} for r, c in reversed(rows)]

def save_turn(session_id: str, question: str, reply: str) -> None:
    run("INSERT INTO messages (session_id, role, content) VALUES (?, ?, ?)",
        [(session_id, "user", question), (session_id, "assistant", reply)])

def clear_history(session_id: str) -> None:
    run("DELETE FROM messages WHERE session_id = ?", [(session_id,)])
