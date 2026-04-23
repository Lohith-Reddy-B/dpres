# ===========================================
# DPRES Project - Quick Start Script
# ===========================================
# This script helps you start all services

Write-Host "===========================================" -ForegroundColor Cyan
Write-Host "    DPRES - Disaster Preparedness System   " -ForegroundColor Cyan
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host ""

# Function to check if a command exists
function Test-Command {
    param($Command)
    try {
        if (Get-Command $Command -ErrorAction Stop) {
            return $true
        }
    } catch {
        return $false
    }
}

# Check prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
Write-Host ""

$allGood = $true

if (Test-Command "java") {
    $javaVersion = java -version 2>&1 | Select-String "version" | Out-String
    Write-Host "✓ Java installed: $javaVersion" -ForegroundColor Green
} else {
    Write-Host "✗ Java not found. Please install Java 17+" -ForegroundColor Red
    $allGood = $false
}

if (Test-Command "mvn") {
    Write-Host "✓ Maven installed" -ForegroundColor Green
} else {
    Write-Host "✗ Maven not found. Please install Maven 3.8+" -ForegroundColor Red
    $allGood = $false
}

if (Test-Command "python") {
    $pythonVersion = python --version
    Write-Host "✓ Python installed: $pythonVersion" -ForegroundColor Green
} else {
    Write-Host "✗ Python not found. Please install Python 3.10+" -ForegroundColor Red
    $allGood = $false
}

if (Test-Command "mysql") {
    Write-Host "✓ MySQL installed" -ForegroundColor Green
} else {
    Write-Host "⚠ MySQL command not found in PATH" -ForegroundColor Yellow
    Write-Host "  Make sure MySQL is installed and running" -ForegroundColor Yellow
}

Write-Host ""

if (-not $allGood) {
    Write-Host "Please install missing prerequisites before continuing." -ForegroundColor Red
    Write-Host "See SETUP_GUIDE.md for installation instructions." -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit
}

# Menu
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host "Select an option:" -ForegroundColor White
Write-Host "1. Setup Database (Run SQL scripts)" -ForegroundColor White
Write-Host "2. Start Backend (Spring Boot)" -ForegroundColor White
Write-Host "3. Train AI Model" -ForegroundColor White
Write-Host "4. Start AI Service (Flask)" -ForegroundColor White
Write-Host "5. Open Frontend (Browser)" -ForegroundColor White
Write-Host "6. Start All Services" -ForegroundColor White
Write-Host "7. Exit" -ForegroundColor White
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host ""

$choice = Read-Host "Enter your choice (1-7)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "Setting up database..." -ForegroundColor Yellow
        Write-Host "Please run the SQL scripts manually in MySQL Workbench:" -ForegroundColor Yellow
        Write-Host "1. database\schema.sql" -ForegroundColor Cyan
        Write-Host "2. database\seed_data.sql" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Or use MySQL command line:" -ForegroundColor Yellow
        Write-Host "mysql -u root -p < database\schema.sql" -ForegroundColor Cyan
        Write-Host "mysql -u root -p < database\seed_data.sql" -ForegroundColor Cyan
    }
    
    "2" {
        Write-Host ""
        Write-Host "Starting Spring Boot Backend..." -ForegroundColor Yellow
        Set-Location backend
        Start-Process powershell -ArgumentList "mvn spring-boot:run"
        Write-Host "Backend starting in new window..." -ForegroundColor Green
        Write-Host "URL: http://localhost:8080" -ForegroundColor Cyan
        Set-Location ..
    }
    
    "3" {
        Write-Host ""
        Write-Host "Training AI Model..." -ForegroundColor Yellow
        Set-Location ai-service
        python train_model.py
        Set-Location ..
        Write-Host ""
        Write-Host "Model training complete!" -ForegroundColor Green
    }
    
    "4" {
        Write-Host ""
        Write-Host "Starting AI Service..." -ForegroundColor Yellow
        Set-Location ai-service\api
        Start-Process powershell -ArgumentList "python app.py"
        Write-Host "AI Service starting in new window..." -ForegroundColor Green
        Write-Host "URL: http://localhost:5000" -ForegroundColor Cyan
        Set-Location ..\..
    }
    
    "5" {
        Write-Host ""
        Write-Host "Opening frontend..." -ForegroundColor Yellow
        Start-Process "login.html"
        Write-Host "Frontend opened in browser!" -ForegroundColor Green
    }
    
    "6" {
        Write-Host ""
        Write-Host "Starting all services..." -ForegroundColor Yellow
        Write-Host ""
        
        # Start Backend
        Write-Host "1. Starting Backend..." -ForegroundColor Cyan
        Set-Location backend
        Start-Process powershell -ArgumentList "-NoExit", "mvn spring-boot:run"
        Set-Location ..
        Start-Sleep -Seconds 2
        
        # Start AI Service
        Write-Host "2. Starting AI Service..." -ForegroundColor Cyan
        Set-Location ai-service\api
        Start-Process powershell -ArgumentList "-NoExit", "python app.py"
        Set-Location ..\..
        Start-Sleep -Seconds 2
        
        # Open Frontend
        Write-Host "3. Opening Frontend..." -ForegroundColor Cyan
        Start-Process "login.html"
        
        Write-Host ""
        Write-Host "===========================================" -ForegroundColor Green
        Write-Host "All services started!" -ForegroundColor Green
        Write-Host "Backend:  http://localhost:8080" -ForegroundColor Cyan
        Write-Host "AI:       http://localhost:5000" -ForegroundColor Cyan
        Write-Host "Frontend: Opened in browser" -ForegroundColor Cyan
        Write-Host "===========================================" -ForegroundColor Green
    }
    
    "7" {
        Write-Host ""
        Write-Host "Exiting..." -ForegroundColor Yellow
        exit
    }
    
    default {
        Write-Host ""
        Write-Host "Invalid choice. Please run the script again." -ForegroundColor Red
    }
}

Write-Host ""
Read-Host "Press Enter to exit"
