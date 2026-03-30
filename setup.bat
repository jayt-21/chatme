@echo off
REM ChatMe - Full Stack Setup for Windows
REM This script automates the setup process

echo.
echo ========================================================
echo      ChatMe - Full Stack Real-time Chat App
echo      Automated Setup for Windows
echo ========================================================
echo.

REM Check Node.js installation
echo Checking Node.js installation...
node -v >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Download the LTS version and run the installer.
    echo.
    pause
    exit /b 1
)

echo ✓ Node.js is installed
node -v
echo ✓ npm version:
npm -v
echo.

REM Setup Backend
echo.
echo ========================================================
echo Step 1: Setting up Backend
echo ========================================================
echo.
cd backend

if not exist node_modules (
    echo Installing backend dependencies (this may take a few minutes)...
    call npm install
    if errorlevel 1 (
        echo.
        echo ERROR: Failed to install backend dependencies
        echo Please run: cd backend && npm install
        pause
        exit /b 1
    )
    echo ✓ Backend dependencies installed
) else (
    echo ✓ Backend dependencies already installed
)

if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo ✓ .env file created
    echo.
    echo Please edit backend\.env if using MongoDB Atlas:
    echo MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/chatme
    echo.
) else (
    echo ✓ .env file already exists
)

cd ..
echo ✓ Backend setup complete
echo.

REM Setup Frontend
echo.
echo ========================================================
echo Step 2: Setting up Frontend
echo ========================================================
echo.
cd frontend

if not exist node_modules (
    echo Installing frontend dependencies (this may take a few minutes)...
    call npm install
    if errorlevel 1 (
        echo.
        echo ERROR: Failed to install frontend dependencies
        echo Please run: cd frontend && npm install
        pause
        exit /b 1
    )
    echo ✓ Frontend dependencies installed
) else (
    echo ✓ Frontend dependencies already installed
)

if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo ✓ .env file created
) else (
    echo ✓ .env file already exists
)

cd ..
echo ✓ Frontend setup complete
echo.

REM Setup Complete
echo.
echo ========================================================
echo      ✓ Setup Complete!
echo ========================================================
echo.
echo Next steps:
echo.
echo 1. Start BACKEND:
echo    cd backend
echo    npm run dev
echo.
echo 2. Start FRONTEND (in another terminal):
echo    cd frontend
echo    npm start
echo.
echo 3. Open http://localhost:3000 in your browser
echo.
echo 4. Enter a username, select a room, and start chatting!
echo.
echo For help, read:
echo - README.md
echo - QUICKSTART.md
echo - WINDOWS_SETUP.md
echo - TROUBLESHOOTING.md
echo.
pause
