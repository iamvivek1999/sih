# PM Internship System - Frontend Only Startup Script
# This script starts only the frontend for development

Write-Host "🚀 Starting Frontend Only..." -ForegroundColor Green

# Check if we're in the right directory
if (-not (Test-Path "client/package.json")) {
    Write-Host "❌ Error: Please run this script from the project root directory" -ForegroundColor Red
    exit 1
}

# Check if client dependencies are installed
if (-not (Test-Path "client/node_modules")) {
    Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
    Set-Location client
    npm install --legacy-peer-deps
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to install frontend dependencies" -ForegroundColor Red
        Set-Location ..
        exit 1
    }
    Set-Location ..
}

Write-Host "🌐 Starting Frontend (Port 3000)..." -ForegroundColor Green
Write-Host "⚠️  Note: Backend and AI services are not running" -ForegroundColor Yellow
Write-Host "   - Login/authentication will not work" -ForegroundColor Yellow
Write-Host "   - API calls will fail" -ForegroundColor Yellow
Write-Host "   - This is for UI development only" -ForegroundColor Yellow
Write-Host ""

# Start frontend
Set-Location client
npm start
