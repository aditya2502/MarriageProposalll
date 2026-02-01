@echo off
echo ========================================
echo   Deploy to GitHub - Quick Guide
echo ========================================
echo.
echo Since Git is not installed, we'll use the
echo EASIEST method - GitHub Web Interface!
echo.
echo ========================================
echo   STEP 1: Install Git (Optional)
echo ========================================
echo.
echo Would you like to install Git now?
echo This will allow you to use Git commands.
echo.
echo [1] Yes, install Git (recommended)
echo [2] No, use web upload method instead
echo.
set /p choice="Enter your choice (1 or 2): "

if "%choice%"=="1" (
    echo.
    echo Opening Git download page...
    start https://git-scm.com/downloads
    echo.
    echo Please download and install Git, then run this script again.
    echo.
    pause
    exit /b 0
)

echo.
echo ========================================
echo   Using Web Upload Method
echo ========================================
echo.
echo Opening GitHub in your browser...
echo.
echo Follow these steps:
echo.
echo 1. Sign in to GitHub (or create account)
echo 2. Click "New repository" (green button)
echo 3. Name it: "marriage-proposal-cutu"
echo 4. Choose: Private (recommended)
echo 5. DON'T check "Initialize with README"
echo 6. Click "Create repository"
echo 7. Click "uploading an existing file"
echo 8. Drag ALL files from this folder
echo 9. EXCLUDE: node_modules, dist, build
echo 10. Click "Commit changes"
echo.
echo ========================================
echo.

REM Open GitHub
start https://github.com/new

echo.
echo GitHub is opening in your browser!
echo Follow the steps shown above.
echo.
pause
