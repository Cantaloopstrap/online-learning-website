@echo off
echo Starting Online Learning Website Development Environment...
echo.

:: Check if Node.js is installed
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed!
    pause
    exit /b 1
)

echo Node.js found!
echo.

:: Start Backend Server
echo Starting Backend Server on port 4000...
start "Backend Server" cmd /k "cd server && npm run dev"

:: Wait a moment
timeout /t 3 /nobreak >nul

:: Start Frontend Server
echo Starting Frontend Server on port 5173...
start "Frontend Server" cmd /k "cd client && npm run dev"

echo.
echo Development servers starting...
echo Backend API: http://localhost:4000
echo Frontend App: http://localhost:5173
echo.
echo Press any key to open the browser...
pause >nul

:: Open browser
start http://localhost:5173
