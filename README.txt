SRI LANKA TOURISM CHATBOT
=========================
A travel chatbot: Next.js frontend, Python FastAPI backend, Google Gemini API.
Destinations are stored in a JSON file and chat history in SQLite.

1. REQUIREMENTS
- Python 3.10 or later (tick "Add python.exe to PATH" during installation)
- Node.js 20.9 or later (LTS)
- Gemini API key: https://aistudio.google.com/apikey

2. STRUCTURE
backend\app\main.py          API endpoints, CORS, error handling
backend\app\ai.py            Calls Gemini
backend\app\recommender.py   Selects matching destinations
backend\app\schemas.py       Request and response models
backend\app\db.py            Reads JSON, stores chat history
backend\app\__init__.py      Loads .env
backend\data\                destinations.json and chat.db (created automatically)
frontend\src\app\            Page, layout, styles
frontend\src\components\     Chat window, header, messages, input, suggestions
frontend\src\services\       chatService.ts (all API calls)
frontend\src\types\          TypeScript interfaces

3. CONFIGURATION
backend\requirements.txt:
    fastapi
    uvicorn[standard]
    httpx
    pydantic
    python-dotenv

backend\.env:
    GEMINI_API_KEY=your-key
    GEMINI_MODEL=gemini-3.5-flash-lite
    CORS_ORIGINS=http://localhost:3000

frontend\.env.local:
    NEXT_PUBLIC_API_URL=http://localhost:8000

4. RUN THE BACKEND (PowerShell window 1, inside the backend folder)
First time only:
    python -m venv .venv
    .venv\Scripts\Activate.ps1
    python -m pip install -r requirements.txt
Every time:
    .venv\Scripts\Activate.ps1
    python -m uvicorn app.main:app --reload --port 8000
Ready when you see "Application startup complete".
API test page: http://localhost:8000/docs

5. RUN THE FRONTEND (PowerShell window 2, inside the frontend folder)
First time only:
    npm install
    copy .env.local.example .env.local
Every time:
    npm run dev
Open http://localhost:3000

6. API ENDPOINTS
POST    /api/chat
GET     /api/destinations
GET     /api/destinations/{id}
GET     /api/chat/history/{session_id}
DELETE  /api/chat/history/{session_id}

7. TROUBLESHOOTING
"uvicorn is not recognized"   Use: python -m uvicorn ...
"running scripts is disabled" Run: Set-ExecutionPolicy -Scope Process RemoteSigned
"Can't reach the server"      Check that the backend window is running
502 error                     Read the "AI error:" line in the backend window
429 error                     Free request limit reached; wait and retry
"DLL load failed"             Windows policy blocked a file; contact your IT team
To stop either server, press Ctrl + C.

8. IMPORTANT NOTES
- Never share your API key or upload .env to GitHub.
- Google may use free-tier data to improve its products; do not send personal information.
- Verify the sample destination data before real use.
- Before going public, add user login and rate limiting.







Here is how data is fetched when you ask a question such as *"Suggest beaches"*, file by file.

**Frontend**

1. `ChatInput.tsx`: you type a message and press **Send** or Enter.
2. `ChatWindow.tsx`: the `send()` function shows your message and starts the loading indicator.
3. `chatService.ts`: Axios sends it to the backend:
   ```ts
   api.post("/api/chat", { session_id, message })
   ```

**Backend**

4. `main.py`: receives the `POST /api/chat` request.
5. `schemas.py`: checks that `session_id` and `message` are valid.
6. `db.py`: `load_history()` reads the last 10 messages from `chat.db`.
7. `recommender.py`: `find_relevant()` picks the 6 best-matching destinations.
8. `db.py`: `load_destinations()`, called by the recommender, reads them from `destinations.json`.
9. `ai.py`: sends the question, recent chat and destinations to Gemini and gets the reply.
10. `db.py`: `save_turn()` saves the question and reply in `chat.db`.

**Back to the screen**

11. `main.py`: returns JSON containing `reply` and `destinations`.
12. `ChatWindow.tsx`: adds the reply to its state.
13. `ChatMessage.tsx`: displays it on the left.

**When the page opens**, `ChatWindow.tsx` calls `chatService.history()`, which requests `GET /api/chat/history/{session_id}`. The saved messages come from `chat.db`.

**To view only the destinations**, open http://localhost:8000/api/destinations in your browser. `chatService.ts` also has a `destinations()` function, but no component uses it yet.