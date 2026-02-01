@echo off
echo ========================================
echo   Deploy to GitHub via Command Line
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo Git is not installed!
    echo.
    echo Please install Git first:
    echo 1. Download from: https://git-scm.com/downloads
    echo 2. Run the installer (accept all defaults)
    echo 3. Close and reopen this window
    echo 4. Run this script again
    echo.
    echo Opening Git download page...
    start https://git-scm.com/downloads
    pause
    exit /b 1
)

echo Git is installed! ✓
echo.

REM Navigate to project directory
cd /d "%~dp0"

echo ========================================
echo   Step 1: Initialize Git Repository
echo ========================================
echo.

if exist .git (
    echo Git repository already exists.
    echo.
) else (
    git init
    if errorlevel 1 (
        echo ERROR: Failed to initialize git
        pause
        exit /b 1
    )
    echo Git repository initialized! ✓
    echo.
)

echo ========================================
echo   Step 2: Configure Git (if needed)
echo ========================================
echo.

git config user.name >nul 2>&1
if errorlevel 1 (
    echo Git needs your name and email for commits.
    echo.
    set /p gitname="Enter your name (for Git commits): "
    set /p gitemail="Enter your email (for Git commits): "
    git config user.name "%gitname%"
    git config user.email "%gitemail%"
    echo Git configured! ✓
    echo.
) else (
    echo Git is already configured.
    echo.
)

echo ========================================
echo   Step 3: Add All Files
echo ========================================
echo.

git add .
if errorlevel 1 (
    echo ERROR: Failed to add files
    pause
    exit /b 1
)

echo Files added! ✓
echo.

echo ========================================
echo   Step 4: Create Initial Commit
echo ========================================
echo.

git commit -m "Initial commit: Marriage proposal for Cutu" >nul 2>&1
if errorlevel 1 (
    echo No changes to commit, or commit already exists.
    echo.
) else (
    echo Commit created! ✓
    echo.
)

echo ========================================
echo   Step 5: Connect to GitHub
echo ========================================
echo.
echo Now you need to create a repository on GitHub:
echo.
echo 1. Go to: https://github.com/new
echo 2. Repository name: marriage-proposal-cutu
echo 3. Choose: Private (recommended)
echo 4. DON'T initialize with README
echo 5. Click "Create repository"
echo.
echo After creating, GitHub will show you commands.
echo Copy the repository URL (HTTPS format)
echo.
set /p repourl="Paste your GitHub repository URL here: "

if "%repourl%"=="" (
    echo.
    echo No URL provided. Exiting.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Step 6: Add Remote Repository
echo ========================================
echo.

git remote remove origin >nul 2>&1
git remote add origin "%repourl%"
if errorlevel 1 (
    echo ERROR: Failed to add remote
    echo Make sure the URL is correct
    pause
    exit /b 1
)

echo Remote added! ✓
echo.

echo ========================================
echo   Step 7: Push to GitHub
echo ========================================
echo.

git branch -M main
git push -u origin main

if errorlevel 1 (
    echo.
    echo ========================================
    echo   Authentication Required
    echo ========================================
    echo.
    echo GitHub may ask for authentication.
    echo.
    echo Options:
    echo 1. Use GitHub Personal Access Token
    echo 2. Use GitHub Desktop
    echo 3. Use SSH keys
    echo.
    echo For Personal Access Token:
    echo 1. Go to: https://github.com/settings/tokens
    echo 2. Generate new token (classic)
    echo 3. Select: repo scope
    echo 4. Copy token and use as password
    echo.
    echo Or use GitHub Desktop for easier setup.
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   ✅ SUCCESS! Deployed to GitHub!
echo ========================================
echo.
echo Your repository is at: %repourl%
echo.
echo To enable GitHub Pages (live website):
echo 1. Go to repository Settings
echo 2. Click Pages
echo 3. Source: Deploy from branch
echo 4. Branch: main, Folder: / (root)
echo 5. Save
echo.
pause
