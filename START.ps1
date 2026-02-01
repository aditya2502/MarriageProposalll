Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Marriage Proposal for Cutu" -ForegroundColor Magenta
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Starting the server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "The page will open in your browser at:" -ForegroundColor Green
Write-Host "http://localhost:7777" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location $PSScriptRoot

# Try to start Python server
try {
    python -m http.server 7777
} catch {
    Write-Host "Error: Python is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Python from https://www.python.org/" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Or try opening index.html directly in your browser" -ForegroundColor Yellow
    pause
}
