@echo off
echo ========================================================
echo Starting Internal Approval Management System...
echo ========================================================

start "Backend Server (Port 5001)" cmd /k "cd /d %~dp0backend && node index.js"
timeout /t 3 /nobreak >nul
start "Frontend App (Port 5173)" cmd /k "cd /d %~dp0frontend && npm run dev -- --host 127.0.0.1 --port 5173"
timeout /t 3 /nobreak >nul

start http://127.0.0.1:5173
echo ========================================================
echo System is online!
echo Frontend: http://127.0.0.1:5173
echo Backend:  http://localhost:5001
echo ========================================================
