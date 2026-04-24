# Makefile for FabricateX Development

.PHONY: help build up down logs shell test lint docker-build docker-push clean

# Colors for output
YELLOW=\033[0;33m
GREEN=\033[0;32m
NC=\033[0m # No Color

help:
	@echo "$(YELLOW)FabricateX Makefile Commands$(NC)"
	@echo ""
	@echo "$(GREEN)Docker Commands:$(NC)"
	@echo "  make build              Build all Docker images"
	@echo "  make up                 Start all services with docker-compose"
	@echo "  make down               Stop all services"
	@echo "  make down-clean         Stop services and remove volumes"
	@echo "  make logs               View logs from all services"
	@echo "  make logs-backend       View backend logs"
	@echo "  make logs-frontend      View frontend logs"
	@echo "  make shell-backend      Open shell in backend container"
	@echo "  make shell-frontend     Open shell in frontend container"
	@echo "  make shell-db           Open shell in database container"
	@echo ""
	@echo "$(GREEN)Development Commands:$(NC)"
	@echo "  make install            Install dependencies (frontend & backend)"
	@echo "  make dev                Start development servers locally (no Docker)"
	@echo "  make test               Run tests"
	@echo "  make lint               Run linter"
	@echo ""
	@echo "$(GREEN)Docker Image Commands:$(NC)"
	@echo "  make docker-build       Build Docker images"
	@echo "  make docker-clean       Remove Docker images and containers"
	@echo ""
	@echo "$(GREEN)Database Commands:$(NC)"
	@echo "  make db-init            Initialize database schema"
	@echo "  make db-shell           Access database shell"
	@echo ""
	@echo "$(GREEN)Utility Commands:$(NC)"
	@echo "  make status             Check service status"
	@echo "  make clean              Clean up all artifacts"
	@echo "  make help               Show this help message"

# Docker Compose Commands
build:
	@echo "$(YELLOW)Building all Docker images...$(NC)"
	docker-compose build
	@echo "$(GREEN)✓ Build complete$(NC)"

up:
	@echo "$(YELLOW)Starting all services...$(NC)"
	docker-compose up -d
	@echo "$(GREEN)✓ Services started$(NC)"
	@echo ""
	@echo "$(YELLOW)Available at:$(NC)"
	@echo "  Frontend: http://localhost:3000"
	@echo "  Backend:  http://localhost:5000"
	@echo "  Database: localhost:5432"

down:
	@echo "$(YELLOW)Stopping all services...$(NC)"
	docker-compose down
	@echo "$(GREEN)✓ Services stopped$(NC)"

down-clean:
	@echo "$(YELLOW)Stopping services and removing volumes...$(NC)"
	docker-compose down -v
	@echo "$(GREEN)✓ Services stopped and cleaned$(NC)"

logs:
	docker-compose logs -f

logs-backend:
	docker-compose logs -f backend

logs-frontend:
	docker-compose logs -f frontend

logs-db:
	docker-compose logs -f db

status:
	@echo "$(YELLOW)Service Status:$(NC)"
	docker-compose ps

shell-backend:
	docker-compose exec backend sh

shell-frontend:
	docker-compose exec frontend sh

shell-db:
	docker-compose exec db bash

# Development Commands
install:
	@echo "$(YELLOW)Installing frontend dependencies...$(NC)"
	npm install
	@echo "$(GREEN)✓ Frontend dependencies installed$(NC)"
	@echo ""
	@echo "$(YELLOW)Installing backend dependencies...$(NC)"
	cd backend && npm install
	@echo "$(GREEN)✓ Backend dependencies installed$(NC)"

dev:
	@echo "$(YELLOW)Starting development servers...$(NC)"
	@echo "Frontend will start on http://localhost:5173"
	@echo "Backend will start on http://localhost:5000"
	@echo ""
	@echo "$(YELLOW)Starting backend in new terminal...$(NC)"
	@echo "Run this command in another terminal:"
	@echo "  cd backend && npm run dev"
	npm run dev

test:
	@echo "$(YELLOW)Running tests...$(NC)"
	npm test --if-present
	@echo ""
	@echo "$(YELLOW)Running backend tests...$(NC)"
	cd backend && npm test --if-present

lint:
	@echo "$(YELLOW)Running linter...$(NC)"
	npm run lint --if-present
	@echo ""
	@echo "$(YELLOW)Running backend linter...$(NC)"
	cd backend && npm run lint --if-present

docker-build:
	@echo "$(YELLOW)Building Docker images...$(NC)"
	docker build -t fabricatex-backend:latest ./backend
	docker build -t fabricatex-frontend:latest .
	@echo "$(GREEN)✓ Docker images built$(NC)"

docker-clean:
	@echo "$(YELLOW)Cleaning Docker resources...$(NC)"
	docker-compose down -v
	docker rmi fabricatex-backend:latest fabricatex-frontend:latest 2>/dev/null || true
	@echo "$(GREEN)✓ Docker resources cleaned$(NC)"

# Database Commands
db-init:
	@echo "$(YELLOW)Initializing database...$(NC)"
	docker-compose exec db psql -U postgres -d fabricatex -f /docker-entrypoint-initdb.d/schema.sql
	@echo "$(GREEN)✓ Database initialized$(NC)"

db-shell:
	docker-compose exec db psql -U postgres -d fabricatex

# Utility Commands
clean:
	@echo "$(YELLOW)Cleaning up artifacts...$(NC)"
	rm -rf dist build coverage node_modules backend/node_modules
	docker-compose down -v
	@echo "$(GREEN)✓ Cleanup complete$(NC)"

.DEFAULT_GOAL := help
