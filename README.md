# AI Pharmacy System

An AI-powered pharmacy management system with chat, medicine inventory, and order management.

---

## Requirements

Install these before starting:

| Tool | Download |
|---|---|
| Python 3.11+ | https://python.org |
| Java 17+ | https://adoptium.net |
| Node.js 20+ | https://nodejs.org |
| Git | https://git-scm.com |

---

## Setup

### 1. Clone the project

```bash
git clone https://github.com/patilcodesx/AI-Pharmacy-System.git
cd AI-Pharmacy-System
cd "AI Pharmacy System"
```

### 2. Setup Python AI Service

```bash
cd ai_services
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file inside `ai_services/`:

```
ANTHROPIC_API_KEY=your_api_key_here
```

> Get your API key from: https://console.anthropic.com

---

## Running the Project

Open **3 separate Command Prompt windows** and run one command in each.

### Window 1 — Python AI Service

```bash
cd "AI Pharmacy System/ai_services"
venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

### Window 2 — Java Backend

```bash
cd "AI Pharmacy System/backend"
mvnw.cmd spring-boot:run
```

### Window 3 — Frontend

```bash
cd "AI Pharmacy System/frontend"
npm install
npm run dev
```

---

## Open in Browser

```
http://localhost:5173
```

---

## Port Reference

| Service | Port |
|---|---|
| Python AI (FastAPI) | 8000 |
| Java Backend (Spring Boot) | 8080 |
| Frontend (React + Vite) | 5173 |

---

## Project Structure

```
AI Pharmacy System/
├── ai_services/      # Python FastAPI + AI Agent
├── backend/          # Java Spring Boot Gateway
└── frontend/         # React Frontend
```
