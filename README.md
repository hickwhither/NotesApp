# NotesApp full stack
Name: Bùi Thiệu Khiêm \
ID: 26560030
- Frontend (`client/`): React 19, Vite 8, Axios, Bootstrap 6
- Backend (`api/`): Node.js, Express 5, SQLite, CORS, dotenv

## Usage

### Backend (`api/`)
```bash
cd api
npm install
npm run dev
```
The API server runs at `http://localhost:5000` by default (SQLite database is created automatically at `api/notes.db`).

### Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
The frontend runs at `http://localhost:5173` and connects to `http://localhost:5000/api/notes` by default.

### Optional Environment Variables
- `api/.env` (copy `api/.env.example`):
  - `PORT=5000`
  - `DB_PATH=./notes.db`
- `client/.env` (copy `client/.env.example`):
  - `VITE_API_URL=http://localhost:5000/api/notes`
