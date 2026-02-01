@echo off
echo ========================================
echo   Setting up Git for GitHub Deployment
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo.
    echo Please install Git from:
    echo https://git-scm.com/downloads
    echo.
    echo After installing, run this script again.
    pause
    exit /b 1
)

echo Git is installed!
echo.
echo ========================================
echo   Initializing Git Repository
echo ========================================
echo.

REM Initialize git
git init
if errorlevel 1 (
    echo ERROR: Failed to initialize git
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Adding Files
echo ========================================
echo.

REM Add all files
git add .
if errorlevel 1 (
    echo ERROR: Failed to add files
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Creating Initial Commit
echo ========================================
echo.

REM Create commit
git commit -m "Initial commit: Marriage proposal for Cutu"
if errorlevel 1 (
    echo.
    echo NOTE: If this is your first time using Git,
    echo you need to configure your name and email:
    echo.
    echo   git config --global user.name "Your Name"
    echo   git config --global user.email "your.email@example.com"
    echo.
    echo Then run this script again.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   ✅ Git Repository Ready!
echo ========================================
echo.
echo Next steps:
echo 1. Create a repository on GitHub.com
echo 2. Copy the repository URL
echo 3. Run these commands:
echo.
echo   git remote add origin YOUR_REPO_URL
echo   git branch -M main
echo   git push -u origin main
echo.
echo Or see DEPLOY_TO_GITHUB.md for detailed instructions.
echo.
pause
