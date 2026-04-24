# GitHub Actions Workflows

This directory contains automated CI/CD workflows for the FabricateX project.

## Workflows

### 1. CI/CD Pipeline (`ci-cd.yml`)
**Trigger:** Push to main/develop or Pull Request
**Purpose:** Automated testing, building, and container image creation

**Jobs:**
- ✅ Backend Tests - Node.js tests, linting, vulnerabilities
- ✅ Frontend Tests - React build, linting
- ✅ Docker Build Backend - Multi-stage build, push to registry
- ✅ Docker Build Frontend - Multi-stage build, push to registry
- ✅ Docker Compose Test - Full stack integration test
- ✅ Code Quality - Dependencies, audit, reporting
- ✅ Security Scan - Trivy vulnerability scan

**Status:** Check by going to repository Actions tab

---

### 2. Deployment (`deploy.yml`)
**Trigger:** Push to main or manual workflow_dispatch
**Purpose:** Production deployment with versioning

**Features:**
- Builds Docker images with semantic versioning
- Pushes to GitHub Container Registry (GHCR)
- Tracks deployments in GitHub
- Generates deployment summary
- Supports staging and production environments

**Manual Deploy:**
1. Go to Actions tab
2. Select "Deploy to Production"
3. Click "Run workflow"
4. Choose environment (staging/production)

---

### 3. Code Quality & Security (`quality.yml`)
**Trigger:** Push to main/develop, Pull Request, or Daily (2 AM UTC)
**Purpose:** Continuous code quality monitoring

**Jobs:**
- 🔍 Dependency Check - OWASP vulnerability analysis
- 🧹 Lint Check - ESLint enforcement
- 📦 SCA Scan - Software Composition Analysis
- 🐳 Container Scan - Trivy image scanning
- 📋 Dockerfile Linting - Hadolint validation
- 📊 Code Metrics - Lines of code, file counts

---

## Configuration

### Secrets Required for Deployment

Set in: Settings → Secrets and variables → Actions

```
DOCKER_USERNAME          # For Docker Hub (optional)
DOCKER_PASSWORD          # For Docker Hub (optional)
REGISTRY_TOKEN          # For GitHub Container Registry
DEPLOY_KEY              # SSH key for production server
PROD_DATABASE_URL       # Production database connection
```

### Branch Protection Rules (Recommended)

Set in: Settings → Branches

- Require status checks to pass before merging
- Require code reviews
- Require branches to be up to date

---

## Workflow Status

### View Results
1. Go to repository
2. Click "Actions" tab
3. Select workflow run
4. View logs and artifacts

### Status Badges

Add to README.md:
```markdown
![CI/CD](https://github.com/USERNAME/fabricatex/workflows/CI%2FCD%20Pipeline/badge.svg)
![Deploy](https://github.com/USERNAME/fabricatex/workflows/Deploy%20to%20Production/badge.svg)
![Quality](https://github.com/USERNAME/fabricatex/workflows/Code%20Quality%20%26%20Security/badge.svg)
```

---

## Troubleshooting

### Workflow Not Triggering
- Verify branch name matches trigger conditions
- Check file changes (must match workflow trigger patterns)
- Ensure workflow file is in correct directory (.github/workflows/)

### Build Fails
- Check logs for specific error messages
- Verify Node.js version (18.x)
- Check Docker image dependencies
- Review error in Actions tab

### Docker Push Fails
- Verify GitHub token has packages:write permission
- Check registry credentials
- Ensure Docker image builds successfully locally

### Tests Failing
- Run tests locally: `npm test`
- Check database schema import: `psql -f backend/schema.sql`
- Verify environment variables
- Check logs in Actions tab

---

## Local Testing

Test workflows locally before pushing:

```bash
# Install act (GitHub Actions local runner)
# https://github.com/nektos/act

act push          # Simulate push event
act pull_request  # Simulate pull request event
act -l            # List available workflows
```

---

## Customization

### Add New Workflow
1. Create `.github/workflows/your-workflow.yml`
2. Define trigger events
3. Add jobs and steps
4. Commit and push

### Modify Existing Workflow
1. Edit workflow file
2. Test locally with `act`
3. Commit and push
4. Verify in Actions tab

### Skip Workflow
Add `[skip ci]` to commit message:
```bash
git commit -m "Update readme [skip ci]"
```

---

## Security Considerations

### Best Practices
- ✅ Use environment secrets for sensitive data
- ✅ Pin action versions
- ✅ Minimize permissions (principle of least privilege)
- ✅ Review third-party actions
- ✅ Rotate credentials regularly
- ✅ Audit workflow logs

### Never Commit
- ❌ `.env` files
- ❌ API keys or tokens
- ❌ Database credentials
- ❌ Private keys

### Use Secrets For
- ✅ Database passwords
- ✅ API tokens
- ✅ Deployment credentials
- ✅ Email passwords

---

## Performance Tips

### Speed Up Builds
1. Use `cache` action for dependencies
2. Use Alpine base images
3. Multi-stage Docker builds
4. Parallel job execution
5. Conditional jobs (run only when needed)

### Reduce Costs
- Set appropriate concurrency limits
- Use self-hosted runners if available
- Cache Docker layers
- Optimize dependency downloads

---

## Documentation

- [GitHub Actions Docs](https://docs.github.com/actions)
- [Workflow Syntax](https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions)
- [Container Registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry)

---

**Last Updated:** April 24, 2026
