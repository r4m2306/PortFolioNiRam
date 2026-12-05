@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org then run this again. & pause & exit /b 1)
if not exist node_modules call npm install
if errorlevel 1 (pause & exit /b 1)
start "" cmd /c "timeout /t 15 >nul & start http://localhost:3000"
call npm run dev -- -p 3000
pause
