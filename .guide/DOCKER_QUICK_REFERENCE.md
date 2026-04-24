# Docker & GitHub Actions Quick Reference

## 🐳 Docker Quick Commands

### Start/Stop Services
```bash
# Start all services (detached mode)
docker-compose up -d

# Start and view logs
docker-compose up

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# View status
docker-compose ps
```

### Logs & Monitoring
```bash
# View all logs (follow)
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db

# View last 100 lines
docker-compose logs --tail 100 backend
```

### Shell Access
```bash
# Access backend container
docker-compose exec backend sh

# Access frontend container
docker-compose exec frontend sh

# Access database
docker-compose exec db psql -U postgres -d fabricatex

# Execute command in container
docker-compose exec backend npm list
```

### Building
```bash
# Build all images
docker-compose build

# Build specific service
docker-compose build backend

# Build without cache
docker-compose build --no-cache backend
```

---

## 🚀 Using Docker Scripts (Windows PowerShell)

### Run Helper Script
```powershell
# Make script executable (first time only)
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Show available commands
.\docker-dev.ps1 help

# Build images
.\docker-dev.ps1 build

# Start services
.\docker-dev.ps1 up

# View logs
.\docker-dev.ps1 logs
.\docker-dev.ps1 logs-backend

# Open shells
.\docker-dev.ps1 shell-backend
.\docker-dev.ps1 shell-db

# Stop services
.\docker-dev.ps1 down
.\docker-dev.ps1 down-clean

# Install dependencies
.\docker-dev.ps1 install

# Cleanup
.\docker-dev.ps1 clean
```

---

## 📦 Using Makefile (Linux/Mac)

```bash
# View all commands
make help

# Build and start
make build
make up

# View logs
make logs
make logs-backend

# Open shells
make shell-backend
make shell-db

# Stop services
make down
make down-clean

# Install dependencies
make install

# Cleanup
make clean
```

---

## 🔧 Configuration

### Environment Variables
Create `.env` file in project root:

```env
# Backend
PORT=5000
NODE_ENV=production

# Database
DB_HOST=db
DB_PORT=5432
DB_NAME=fabricatex
DB_USER=postgres
DB_PASSWORD=your_secure_password

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Frontend
CLIENT_URL=http://localhost:3000
VITE_API_URL=http://localhost:5000
```

### Build Images Individually
```bash
# Backend only
docker build -t fabricatex-backend:latest ./backend

# Frontend only
docker build -t fabricatex-frontend:latest .

# Run specific images
docker run -p 5000:5000 fabricatex-backend:latest
docker run -p 3000:3000 fabricatex-frontend:latest
```

---

## 📊 Health Checks

### Check Service Health
```bash
# Backend API
curl http://localhost:5000/api/health

# Frontend (when running with serve)
curl http://localhost:3000

# Database
docker-compose exec db psql -U postgres -c "\l"
```

### Docker Compose Health Status
```bash
# View health status
docker-compose ps

# Output example:
# NAME                 STATUS
# fabricatex-db        healthy
# fabricatex-backend   healthy
# fabricatex-frontend  healthy
```

---

## 🔍 Troubleshooting

### Port Conflicts
```bash
# Find what's using port 5000
netstat -ano | findstr :5000   # Windows
lsof -i :5000                   # Mac/Linux

# Kill process using port (Windows)
taskkill /PID [PID] /F

# Change port in .env or docker-compose.yml
```

### Container Won't Start
```bash
# View error logs
docker-compose logs backend

# Check build
docker build --no-cache ./backend

# Rebuild specific service
docker-compose up --build backend
```

### Database Connection Issues
```bash
# Check database is running
docker-compose ps db

# Verify schema was imported
docker-compose exec db psql -U postgres -d fabricatex -c "\dt"

# Reinitialize database
docker-compose down -v
docker-compose up db
# Wait for health check, then rebuild others
```

### Image Pull/Push Issues
```bash
# Login to Docker Hub
docker login

# Login to GitHub Container Registry
docker login ghcr.io

# Check local images
docker image ls

# Remove unused images
docker image prune

# Remove specific image
docker rmi image_name:tag
```

---

## 🐙 GitHub Actions

### View Workflow Status
1. Push code to repository
2. Go to **Actions** tab
3. Click workflow name
4. View real-time logs

### Trigger Manual Deployment
```bash
# Go to Actions → Deploy to Production → Run workflow
# Select environment (staging/production)
# Click "Run workflow"
```

### Common Workflow Issues

#### Workflow Not Running
- Check branch name matches trigger
- Verify YAML syntax is correct
- Check `.github/workflows/` directory

#### Tests Failing
- View logs in Actions tab
- Run tests locally: `npm test`
- Check environment variables

#### Docker Push Fails
- Verify GitHub token has `packages:write` permission
- Check Docker login credentials
- Ensure image builds locally first

### View Deployment History
```bash
# GitHub CLI
gh run list --workflow=deploy.yml

# Or in GitHub web interface
Actions → Deploy to Production → See all runs
```

---

## 🚀 Deployment Process

### Manual Deployment
```bash
# 1. Create git tag (version)
git tag v1.0.0
git push origin v1.0.0

# 2. Deployment workflow triggers automatically
# 3. Docker images built and pushed
# 4. Check Actions tab for status

# Pull deployed image
docker pull ghcr.io/username/fabricatex-backend:v1.0.0
```

### Deployment Checklist
- ✅ All tests pass
- ✅ Code reviewed and merged to main
- ✅ Environment variables configured
- ✅ Database migrations applied
- ✅ Docker secrets configured
- ✅ Monitoring alerts set up

---

## 📈 Monitoring & Performance

### Docker Stats
```bash
# View resource usage
docker stats

# Specific container
docker stats fabricatex-backend
```

### Logs Analysis
```bash
# Search logs
docker-compose logs | grep ERROR

# Follow specific pattern
docker-compose logs backend | grep "connection"

# Export logs to file
docker-compose logs > logs.txt
```

### Database Monitoring
```bash
# Connect to database
docker-compose exec db psql -U postgres -d fabricatex

# List tables
\dt

# View table info
\d users

# Count records
SELECT COUNT(*) FROM orders;

# View slow queries
\d pg_stat_statements
```

---

## 🔐 Security Best Practices

### Secrets Management
```bash
# Never commit .env
echo ".env" >> .gitignore

# Use GitHub Secrets for CI/CD
# Settings → Secrets and variables → Actions

# Never log sensitive data
docker-compose exec backend grep -i password .env  # ❌ Don't do this
```

### Image Security
```bash
# Scan images for vulnerabilities
docker run --rm -v /var/run/docker.sock:/var/run/docker.sock \
  aquasec/trivy image fabricatex-backend:latest

# Use specific image tags (not latest)
docker run fabricatex-backend:v1.0.0  # ✅ Good
docker run fabricatex-backend:latest   # ❌ Avoid
```

### Network Security
```bash
# Use Docker networks (isolated)
docker network ls
docker network inspect fabricatex-network

# Never expose database to internet
# Only expose API and frontend ports
```

---

## 📚 Useful Docker Commands

```bash
# List containers
docker ps -a

# List images
docker image ls

# Remove unused resources
docker system prune

# View container info
docker inspect container_name

# Copy file from container
docker cp container_name:/path/file .

# Copy file to container
docker cp file container_name:/path/

# Save image
docker save image_name > image.tar

# Load image
docker load < image.tar
```

---

## 🔗 Resources

- [Docker Documentation](https://docs.docker.com)
- [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)
- [GitHub Actions Documentation](https://docs.github.com/actions)
- [GHCR Documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry)

---

## 📋 Common Workflows

### Local Development
```bash
# 1. Start services
docker-compose up

# 2. Make code changes
# (files are hot-reloaded in dev mode)

# 3. View logs if needed
docker-compose logs -f

# 4. Stop when done
docker-compose down
```

### Testing Changes
```bash
# 1. Rebuild image
docker-compose build backend

# 2. Start services
docker-compose up

# 3. Run tests
docker-compose exec backend npm test

# 4. Check logs
docker-compose logs -f

# 5. Clean up
docker-compose down
```

### Database Debugging
```bash
# 1. Connect to database
docker-compose exec db psql -U postgres -d fabricatex

# 2. Query data
SELECT * FROM users LIMIT 5;

# 3. Check schema
\dt

# 4. Exit
\q
```

---

**Last Updated:** April 24, 2026
