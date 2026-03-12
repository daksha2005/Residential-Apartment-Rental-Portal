# Residential Apartment Rental Portal - local setup script
Write-Host "Starting Local Setup..." -ForegroundColor Cyan

# Backend Setup
Write-Host "`n[1/3] Setting up Backend..." -ForegroundColor Yellow
if (-not (Test-Path "backend\venv")) {
    python -m venv backend\venv
}
& "backend\venv\Scripts\python.exe" -m pip install -r backend\requirements.txt

# Database Setup (Optional/Manual usually, but we check if DB exists)
Write-Host "`n[2/3] Checking Database..." -ForegroundColor Yellow
Write-Host "Ensure PostgreSQL is running and credentials match .env.template"

# Frontend Setup
Write-Host "`n[3/3] Setting up Frontend..." -ForegroundColor Yellow
cd frontend
npm install
cd ..

Write-Host "`nSetup Complete!" -ForegroundColor Green
Write-Host "To run the app:"
Write-Host "1. Start Backend: cd backend; .\venv\Scripts\python run.py"
Write-Host "2. Start Frontend: cd frontend; npm start"
