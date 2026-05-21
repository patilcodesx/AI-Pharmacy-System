@echo off
echo Starting AI PHARMACY SYSTEM...
echo.

echo [1/3] Starting Python FastAPI on port 8000...
start "FastAPI" cmd /k "cd /d ""S:\IdeaProjects\AI Pharmacy System\ai_services"" && py -m uvicorn app.main:app --reload"

timeout /t 5 /nobreak >nul

echo [2/3] Starting Spring Boot on port 8080...
start "SpringBoot" cmd /k "cd /d ""S:\IdeaProjects\AI Pharmacy System\backend"" && .\mvnw.cmd spring-boot:run"

timeout /t 10 /nobreak >nul

echo [3/3] Starting React Frontend on port 5173...
start "Frontend" cmd /k "cd /d ""S:\IdeaProjects\AI Pharmacy System\frontend"" && npm run dev"

echo.
echo All services started!
echo React -> http://localhost:5173
echo Spring -> http://localhost:8080
echo FastAPI -> http://localhost:8000
pause