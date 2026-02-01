@echo off
echo ========================================
echo   Install Git and Deploy to GitHub
echo ========================================
echo.

REM Check if Git is already installed
git --version >nul 2>&1
if not errorlevel 1 (
    echo Git is already installed! ✓
    echo.
    goto :deploy
)

echo Git is not installed. Installing now...
echo.

REM Try to install using winget
echo Attempting to install Git using winget...
winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements --silent

REM Wait a moment for installation
timeout /t 3 >nul

REM Check if Git is now available
git --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ========================================
    echo   Manual Installation Required
    echo ========================================
    echo.
    echo Git installation requires administrator approval.
    echo.
    echo Please do ONE of the following:
    echo.
    echo OPTION 1: Install Git manually
    echo 1. Download from: https://git-scm.com/downloads
    echo 2. Run the installer
    echo 3. Accept all defaults
    echo 4. Close and reopen Command Prompt
    echo 5. Run: deploy_github.bat
    echo.
    echo OPTION 2: Run as Administrator
    echo 1. Right-click this file
    echo 2. Select "Run as administrator"
    echo 3. Try again
    echo.
    echo Opening Git download page...
    start https://git-scm.com/downloads
    pause
    exit /b 1
)

:deploy
echo ========================================
echo   Git Installation Complete!
echo ========================================
echo.
echo Now proceeding with GitHub deployment...
echo.
timeout /t 2 >nul

REM Run the deployment script
call deploy_github.bat
