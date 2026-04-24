# FabricateX Docker Helper Script for Windows PowerShell
# Usage: .\docker-dev.ps1 [command]

param(
    [string]$Command = "help"
)

function Show-Help {
    Write-Host "FabricateX Docker Commands" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Usage: .\docker-dev.ps1 [command]" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Docker Commands:" -ForegroundColor Green
    Write-Host "  build              Build all Docker images"
    Write-Host "  up                 Start all services"
    Write-Host "  down               Stop all services"
    Write-Host "  down-clean         Stop services and remove volumes"
    Write-Host "  logs               View logs from all services"
    Write-Host "  logs-backend       View backend logs"
    Write-Host "  logs-frontend      View frontend logs"
    Write-Host "  logs-db            View database logs"
    Write-Host "  shell-backend      Open shell in backend"
    Write-Host "  shell-frontend     Open shell in frontend"
    Write-Host "  shell-db           Open database shell"
    Write-Host "  status             Show service status"
    Write-Host ""
    Write-Host "Development Commands:" -ForegroundColor Green
    Write-Host "  install            Install dependencies"
    Write-Host "  dev                Start dev servers (local)"
    Write-Host "  lint               Run linter"
    Write-Host ""
    Write-Host "Database Commands:" -ForegroundColor Green
    Write-Host "  db-init            Initialize database"
    Write-Host "  db-shell           Access database"
    Write-Host ""
    Write-Host "Utility Commands:" -ForegroundColor Green
    Write-Host "  clean              Clean all artifacts"
    Write-Host "  help               Show this help"
    Write-Host ""
}

function Docker-Build {
    Write-Host "Building all Docker images..." -ForegroundColor Yellow
    docker-compose build
    Write-Host "Build complete!" -ForegroundColor Green
}

function Docker-Up {
    Write-Host "Starting all services..." -ForegroundColor Yellow
    docker-compose up -d
    Write-Host "Services started!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Available at:" -ForegroundColor Yellow
    Write-Host "  Frontend: http://localhost:3000"
    Write-Host "  Backend:  http://localhost:5000"
    Write-Host "  Database: localhost:5432"
}

function Docker-Down {
    Write-Host "Stopping all services..." -ForegroundColor Yellow
    docker-compose down
    Write-Host "Services stopped!" -ForegroundColor Green
}

function Docker-Down-Clean {
    Write-Host "Stopping services and removing volumes..." -ForegroundColor Yellow
    docker-compose down -v
    Write-Host "Services stopped and cleaned!" -ForegroundColor Green
}

function Docker-Logs {
    docker-compose logs -f
}

function Docker-Logs-Backend {
    docker-compose logs -f backend
}

function Docker-Logs-Frontend {
    docker-compose logs -f frontend
}

function Docker-Logs-DB {
    docker-compose logs -f db
}

function Docker-Status {
    Write-Host "Service Status:" -ForegroundColor Yellow
    docker-compose ps
}

function Shell-Backend {
    Write-Host "Opening backend shell..." -ForegroundColor Yellow
    docker-compose exec backend sh
}

function Shell-Frontend {
    Write-Host "Opening frontend shell..." -ForegroundColor Yellow
    docker-compose exec frontend sh
}

function Shell-DB {
    Write-Host "Opening database shell..." -ForegroundColor Yellow
    docker-compose exec db bash
}

function Install-Dependencies {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host "Frontend dependencies installed!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    Set-Location backend
    npm install
    Set-Location ..
    Write-Host "Backend dependencies installed!" -ForegroundColor Green
}

function Dev-Server {
    Write-Host "Starting development servers..." -ForegroundColor Yellow
    Write-Host "Frontend will start on http://localhost:5173" -ForegroundColor Cyan
    Write-Host "Backend will start on http://localhost:5000" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Starting backend in new terminal..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"
    Write-Host "Starting frontend..." -ForegroundColor Cyan
    npm run dev
}

function Run-Lint {
    Write-Host "Running linter..." -ForegroundColor Yellow
    npm run lint --if-present
}

function DB-Init {
    Write-Host "Initializing database..." -ForegroundColor Yellow
    docker-compose exec db psql -U postgres -d fabricatex -f /docker-entrypoint-initdb.d/schema.sql
    Write-Host "Database initialized!" -ForegroundColor Green
}

function DB-Shell {
    Write-Host "Opening database shell..." -ForegroundColor Yellow
    docker-compose exec db psql -U postgres -d fabricatex
}

function Cleanup {
    Write-Host "Cleaning up artifacts..." -ForegroundColor Yellow
    docker-compose down -v
    if (Test-Path "dist") { Remove-Item -Recurse -Force dist }
    if (Test-Path "node_modules") { Remove-Item -Recurse -Force node_modules }
    if (Test-Path "backend\node_modules") { Remove-Item -Recurse -Force backend\node_modules }
    Write-Host "Cleanup complete!" -ForegroundColor Green
}

# Execute command
switch ($Command.ToLower()) {
    "build" { Docker-Build }
    "up" { Docker-Up }
    "down" { Docker-Down }
    "down-clean" { Docker-Down-Clean }
    "logs" { Docker-Logs }
    "logs-backend" { Docker-Logs-Backend }
    "logs-frontend" { Docker-Logs-Frontend }
    "logs-db" { Docker-Logs-DB }
    "status" { Docker-Status }
    "shell-backend" { Shell-Backend }
    "shell-frontend" { Shell-Frontend }
    "shell-db" { Shell-DB }
    "install" { Install-Dependencies }
    "dev" { Dev-Server }
    "lint" { Run-Lint }
    "db-init" { DB-Init }
    "db-shell" { DB-Shell }
    "clean" { Cleanup }
    "help" { Show-Help }
    default { 
        Write-Host "Unknown command: $Command" -ForegroundColor Red
        Write-Host ""
        Show-Help
    }
}
