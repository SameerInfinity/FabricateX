# Docker & GitHub Actions Guide for FabricateX

This guide demonstrates how to use Docker and GitHub Actions for containerization and continuous integration/deployment (CI/CD) in the FabricateX project.

---

## Table of Contents

1. [Docker Setup](#docker-setup)
2. [GitHub Actions Workflows](#github-actions-workflows)
3. [Local Development with Docker](#local-development-with-docker)
4. [Production Deployment](#production-deployment)
5. [Monitoring & Troubleshooting](#monitoring--troubleshooting)

---

## Docker Setup

### Project Structure

The FabricateX project includes Docker configurations for:

- **Backend:** Node.js Express API server
- **Frontend:** React + Vite web application
- **Database:** PostgreSQL
- **Orchestration:** Docker Compose

### Dockerfile Overview

#### Backend Dockerfile (`backend/Dockerfile`)

Uses multi-stage build to optimize image size:

```dockerfile
# Stage 1: Build dependencies
# Stage 2: Production image with only necessary files
```

**Features:**
- Alpine Linux base (small, secure)
- Health checks enabled
- Signal handling with dumb-init
- Production-ready configuration

#### Frontend Dockerfile (`Dockerfile`)

Optimized for React production build:

```dockerfile
# Stage 1: Build React app with Vite
# Stage 2: Serve built application with Nginx/serve
```

**Features:**
- Multi-stage build for efficiency
- Build artifact optimization
- Health checks included
- Global serve package for serving

---

### Docker Compose Configuration

The `docker-compose.yml` orchestrates three services:

#### 1. **Database Service (PostgreSQL)**
```yaml
db:
  image: postgres:15-alpine
  ports: 5432:5432
  volumes: postgres_data (persistent)
  health checks: enabled
```

#### 2. **Backend Service**
```yaml
backend:
  build: ./backend
  ports: 5000:5000
  depends_on: db (waits for health check)
  environment: All backend vars configured
  volumes: uploads directory persistent
```

#### 3. **Frontend Service**
```yaml
frontend:
  build: .
  ports: 3000:3000
  depends_on: backend
  environment: API URL configured
```

---

## Local Development with Docker

### Quick Start

#### Prerequisites
- Docker installed and running
- Docker Compose installed

#### 1. Build All Images
```bash
docker-compose build
```

#### 2. Start All Services
```bash
docker-compose up
```

Services will be available at:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Database:** localhost:5432

#### 3. Check Service Status
```bash
docker-compose ps
```

#### 4. View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

#### 5. Stop Services
```bash
docker-compose down

# Also remove volumes (clean slate)
docker-compose down -v
```

---

### Environment Configuration

Override default environment variables using `.env` file:

```bash
# Create .env file in project root
PORT=5000
DB_HOST=db
DB_PORT=5432
DB_NAME=fabricatex
DB_USER=postgres
DB_PASSWORD=your_secure_password
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:3000
VITE_API_URL=http://localhost:5000
```

Then start with:
```bash
docker-compose --env-file .env up
```

---

### Building Individual Images

#### Backend Only
```bash
docker build -t fabricatex-backend:latest ./backend

# Run locally
docker run -p 5000:5000 \
  -e DB_HOST=host.docker.internal \
  -e DB_PORT=5432 \
  fabricatex-backend:latest
```

#### Frontend Only
```bash
docker build -t fabricatex-frontend:latest .

# Run locally
docker run -p 3000:3000 \
  -e VITE_API_URL=http://localhost:5000 \
  fabricatex-frontend:latest
```

---

### Docker Commands Reference

```bash
# Build services
docker-compose build [service]

# Start services
docker-compose up [-d] [service]

# Stop services
docker-compose down [-v]

# View logs
docker-compose logs [-f] [service]

# Execute commands in container
docker-compose exec [service] command

# Example: Access database
docker-compose exec db psql -U postgres -d fabricatex

# Example: View backend logs
docker-compose exec backend tail -f /app/server.log
```

---

## GitHub Actions Workflows

The project includes three automated workflows:

### 1. **CI/CD Pipeline** (`ci-cd.yml`)

Runs on every push to `main`/`develop` and on pull requests.

**Jobs:**

#### Backend Tests
- Installs dependencies
- Runs linter checks
- Audits for vulnerabilities
- Tests database schema import
- Verifies health endpoint

#### Frontend Tests
- Installs dependencies
- Runs linter checks
- Builds application
- Verifies build artifacts

#### Docker Build Backend
- Builds backend Docker image
- Pushes to GitHub Container Registry (GHCR)
- Only on push events (not PRs)

#### Docker Build Frontend
- Builds frontend Docker image
- Pushes to GitHub Container Registry (GHCR)
- Only on push events (not PRs)

#### Docker Compose Test
- Tests full application stack with docker-compose
- Verifies all services start correctly
- Checks health endpoints
- Tests database connectivity

#### Code Quality Check
- Audits dependencies for vulnerabilities
- Generates quality report
- Posts summary to Actions

#### Security Scan
- Runs Trivy vulnerability scanner
- Uploads results to GitHub Security tab

#### Deployment Ready
- Final check before production deployment
- Confirms all tests passed

**Triggers:**
```yaml
on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]
```

**View Results:**
1. Go to GitHub repository
2. Click "Actions" tab
3. Select workflow run
4. View logs and test results

---

### 2. **Deployment Workflow** (`deploy.yml`)

Handles production deployments with versioning and tracking.

**Features:**

- **Automatic on main branch push**
- **Manual trigger support** (workflow_dispatch)
- **Version tracking** (tags, commits)
- **Environment-specific deployments** (staging, production)
- **Docker image tagging** (version, latest, sha)
- **Deployment tracking** via GitHub API
- **Comprehensive reporting**

**Deployment Process:**
1. Tests pass (from CI/CD)
2. Docker images built with version tag
3. Images pushed to GHCR
4. Deployment created in GitHub
5. Summary posted to Actions

**Trigger Deployment:**

```bash
# Automatic on main branch push
git push origin main

# Manual deployment
# Go to Actions → Deploy to Production → Run workflow
```

**Deploy Staging:**
```
Actions → Deploy to Production → Run workflow
  ↓
Input: staging
```

---

### 3. **Code Quality & Security** (`quality.yml`)

Comprehensive code analysis and security scanning.

**Jobs:**

#### Dependency Check
- Audits npm packages
- Detects vulnerabilities
- Reports high/critical issues
- Tracks package counts

#### Lint Check
- Runs ESLint
- Reports formatting issues
- Enforces code standards

#### Software Composition Analysis
- Uses OWASP Dependency-Check
- Detailed dependency analysis
- Generates reports

#### Container Scan
- Scans backend image with Trivy
- Scans frontend image with Trivy
- Reports critical vulnerabilities
- Uploads to GitHub Security

#### Dockerfile Linting
- Hadolint checks
- Best practices enforcement
- Security validation

#### Code Metrics
- Counts files and lines of code
- Generates metrics report
- Tracks project growth

**Schedule:**
- Runs daily at 2 AM UTC
- Plus on push/PR to main, develop

---

## Workflow Status Badges

Add these badges to your README.md:

```markdown
![CI/CD Pipeline](https://github.com/YOUR_USERNAME/FabricateX/workflows/CI%2FCD%20Pipeline/badge.svg)
![Deploy](https://github.com/YOUR_USERNAME/FabricateX/workflows/Deploy%20to%20Production/badge.svg)
![Code Quality](https://github.com/YOUR_USERNAME/FabricateX/workflows/Code%20Quality%20%26%20Security/badge.svg)
```

---

## Production Deployment

### Prerequisites

1. **GitHub Account** with repository push access
2. **Docker Registry** (GitHub Container Registry is free)
3. **Server/Cloud Platform** (AWS, DigitalOcean, etc.)
4. **Secrets configured** in GitHub repo settings

### Setting Up GitHub Secrets

For deployment workflows, configure these secrets:

```
Settings → Secrets and variables → Actions
```

**Recommended Secrets:**
- `DOCKER_USERNAME` - Docker Hub username
- `DOCKER_PASSWORD` - Docker Hub token
- `REGISTRY_TOKEN` - GitHub Container Registry token
- `DEPLOY_KEY` - SSH key for deployment server
- `PROD_DATABASE_URL` - Production database connection

### Deployment Flow

1. **Development:** Push to `develop` branch
   - CI/CD tests run
   - Docker images built (not pushed)

2. **Staging:** Create pull request to `main`
   - All tests run
   - Code review

3. **Production:** Merge to `main`
   - Tests run
   - Docker images built and pushed
   - Deployment created
   - Images available at `ghcr.io/username/fabricatex-*:latest`

### Manual Deployment

```bash
# Tag a release
git tag v1.0.0
git push origin v1.0.0

# Or use GitHub CLI
gh release create v1.0.0
```

Images will be tagged:
- `ghcr.io/username/fabricatex-backend:v1.0.0`
- `ghcr.io/username/fabricatex-frontend:v1.0.0`
- `ghcr.io/username/fabricatex-backend:latest`
- `ghcr.io/username/fabricatex-frontend:latest`

---

## Monitoring & Troubleshooting

### View Workflow Logs

1. Push code to trigger workflow
2. Go to repository → Actions
3. Click on workflow run
4. View real-time logs

### Common Issues

#### Docker Build Fails
```bash
# Clear Docker cache
docker system prune

# Rebuild without cache
docker-compose build --no-cache
```

#### Port Already in Use
```bash
# Find process using port
lsof -i :5000
lsof -i :3000
lsof -i :5432

# Stop and remove containers
docker-compose down -v
```

#### Database Connection Error
```bash
# Check database logs
docker-compose logs db

# Verify database is running
docker-compose ps

# Wait for health check
docker-compose up --wait
```

#### Image Pull Fails in Workflow
- Verify GitHub token permissions
- Check registry credentials
- Ensure image exists in registry

### Debugging Commands

```bash
# SSH into container
docker-compose exec backend sh
docker-compose exec frontend sh
docker-compose exec db bash

# Check environment variables
docker-compose exec backend env | grep DB

# Inspect container
docker inspect container_name

# View resource usage
docker stats
```

---

## Best Practices

### Docker Best Practices

1. ✅ Use Alpine images (smaller, more secure)
2. ✅ Multi-stage builds (reduce final size)
3. ✅ Health checks (automatic recovery)
4. ✅ Non-root users (security)
5. ✅ Volume mounts (data persistence)
6. ✅ Network isolation (Docker networks)
7. ✅ Environment variables (configuration)

### CI/CD Best Practices

1. ✅ Test before building (fail fast)
2. ✅ Cache dependencies (faster builds)
3. ✅ Security scanning (vulnerability detection)
4. ✅ Artifact storage (preserve builds)
5. ✅ Status checks (branch protection)
6. ✅ Deployment approval (staging first)
7. ✅ Rollback capability (version control)

### Secrets Management

1. ✅ Use GitHub Secrets for sensitive data
2. ✅ Never commit .env files
3. ✅ Rotate credentials regularly
4. ✅ Use specific token scopes
5. ✅ Audit secret access

---

## Additional Resources

- [Docker Documentation](https://docs.docker.com)
- [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Container Registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry)
- [Trivy Vulnerability Scanner](https://github.com/aquasecurity/trivy)

---

## Quick Reference

### Docker Compose Commands
```bash
docker-compose build              # Build all services
docker-compose up                 # Start all services
docker-compose down               # Stop all services
docker-compose logs -f            # View logs
docker-compose ps                 # Show running services
docker-compose exec [service] sh  # Shell into service
```

### GitHub Actions
- **View workflows:** Repository → Actions tab
- **View logs:** Click workflow run → Click job
- **Trigger manually:** Actions tab → Run workflow
- **Check status:** Click badge in PR

### Deployment Commands
```bash
# Check deployment status
git log --oneline | head -5

# View Docker images
docker image ls | grep fabricatex

# Pull latest images
docker pull ghcr.io/username/fabricatex-backend:latest
docker pull ghcr.io/username/fabricatex-frontend:latest
```

---

**Last Updated:** April 24, 2026
