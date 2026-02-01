@echo off
echo ========================================
echo   Marriage Proposal for Cutu
echo ========================================
echo.
echo Starting the server...
echo.
echo The page will open in your browser at:
echo http://localhost:7777
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

cd /d "%~dp0"
python -m http.server 7777

pause
