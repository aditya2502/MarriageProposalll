@echo off
echo ========================================
echo   Creating Marriage Proposal .exe
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed!
    echo Please install Python from https://www.python.org/
    pause
    exit /b 1
)

echo Step 1: Installing PyInstaller...
python -m pip install pyinstaller --quiet
if errorlevel 1 (
    echo ERROR: Failed to install PyInstaller
    pause
    exit /b 1
)

echo.
echo Step 2: Creating executable...
echo This may take a few minutes...
echo.

REM Create the executable
pyinstaller --onefile --windowed --name=MarriageProposal --add-data="index.html;." --add-data="customize.json;." --add-data="img;img" --add-data="style;style" --add-data="script;script" --add-data="song;song" --noconfirm server_launcher.py

if errorlevel 1 (
    echo.
    echo ERROR: Failed to create executable
    pause
    exit /b 1
)

echo.
echo ========================================
echo   SUCCESS! Executable Created!
echo ========================================
echo.
echo Location: dist\MarriageProposal.exe
echo.
echo You can now share this .exe file!
echo The recipient just needs to double-click it.
echo.
pause
