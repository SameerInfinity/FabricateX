# FabricateX Setup Guide

## Current Status ✅
- ✅ Frontend dependencies installed (239 packages)
- ✅ Backend dependencies installed (149 packages)
- ✅ Backend .env file configured
- ❌ PostgreSQL database not yet initialized (PostgreSQL not installed)

---

## Prerequisites Installation

### 1. Install PostgreSQL

PostgreSQL is required for the FabricateX backend to work. Follow these steps:

#### Option A: PostgreSQL Official Installer (Recommended)
1. Download PostgreSQL from: https://www.postgresql.org/download/windows/
2. Run the installer and follow the setup wizard:
   - Select all components (including pgAdmin 4)
   - Set the password for the `postgres` user to: **postgres**
   - Keep the port as: **5432**
   - Select to install as a service and start automatically
3. After installation, add PostgreSQL to your system PATH:
   - Find your PostgreSQL installation folder (typically: `C:\Program Files\PostgreSQL\[version]`)
   - Add `C:\Program Files\PostgreSQL\[version]\bin` to your system PATH environment variable
4. Open a new PowerShell/Command Prompt and verify: `psql --version`

#### Option B: PostgreSQL via Windows Package Manager (if installed)
```powershell
# If you have Chocolatey installed:
choco install postgresql

# If you have Windows Package Manager (winget):
winget install PostgreSQL.PostgreSQL
```

---

### 2. Initialize the Database

After PostgreSQL is installed and running:

1. Open PowerShell and navigate to the backend directory:
```powershell
cd "C:\Users\samee\OneDrive\Desktop\FabricateX-main\FabricateX-main\backend"
```

2. Create the database and import the schema:
```powershell
# Create the database
psql -U postgres -h localhost -c "CREATE DATABASE fabricatex;"

# Import the schema (when prompted, enter password: postgres)
psql -U postgres -h localhost -d fabricatex -f schema.sql
```

3. Verify the database was created:
```powershell
psql -U postgres -h localhost -l
```
You should see `fabricatex` in the list of databases.

---

## Running the Application

Once PostgreSQL is installed and the database is initialized:

### Terminal 1: Start the Backend Server
```powershell
cd "C:\Users\samee\OneDrive\Desktop\FabricateX-main\FabricateX-main\backend"
npm run dev
```
The backend will start on `http://localhost:5000`

### Terminal 2: Start the Frontend Development Server
```powershell
cd "C:\Users\samee\OneDrive\Desktop\FabricateX-main\FabricateX-main"
npm run dev
```
The frontend will start on `http://localhost:5173`

---

## Environment Configuration

Backend environment variables are already configured in `backend/.env`:

```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fabricatex
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=fabricatex_super_secret_jwt_key_2024
JWT_EXPIRES_IN=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=shindeneha8836@gmail.com
EMAIL_PASS=vkaxwanvagdwqhvk
CLIENT_URL=http://localhost:5173
```

**Note:** For production, update the `JWT_SECRET`, email credentials, and other sensitive values.

---

## Project Structure Overview

```
FabricateX-main/
├── src/                    # React frontend source code
│   ├── components/         # React components
│   ├── pages/             # Page components
│   ├── context/           # Context API for state management
│   ├── api/               # Axios API client
│   └── utils/             # Utility functions
├── backend/               # Express.js backend
│   ├── routes/            # API routes (auth, orders, materials, etc.)
│   ├── middleware/        # Authentication middleware
│   ├── utils/             # Backend utilities (mailer, etc.)
│   ├── db.js             # PostgreSQL connection pool
│   ├── server.js         # Main server file
│   └── schema.sql        # Database schema
├── package.json           # Frontend dependencies
├── vite.config.js         # Vite configuration
└── index.html             # Main HTML file
```

---

## Troubleshooting

### PostgreSQL Connection Error
If you see: `PostgreSQL connection error: connect ECONNREFUSED 127.0.0.1:5432`

- Ensure PostgreSQL is installed and running
- Check if the service is started: `Get-Service postgresql-x64-[version]`
- Start the service if needed: `Start-Service postgresql-x64-[version]`

### Port Already in Use
If port 5000 (backend) or 5173 (frontend) is already in use:
- Backend: Change `PORT` in `backend/.env`
- Frontend: Vite will automatically use the next available port

### Module Not Found Errors
Ensure dependencies are installed:
```powershell
# In root directory
npm install

# In backend directory
cd backend && npm install
```

---

## Features

- **Frontend:** React 19 + Vite for modern web UI
- **Backend:** Express.js with PostgreSQL database
- **Authentication:** JWT-based authentication with bcryptjs
- **Features:** Material estimation, order management, admin dashboard
- **Styling:** Bootstrap 5 + custom CSS
- **3D Graphics:** Three.js + React Three Fiber for 3D visualization

---

## Next Steps

1. ✅ Install PostgreSQL
2. ✅ Create the database and import schema
3. Start both development servers
4. Open `http://localhost:5173` in your browser
5. Test the application with demo credentials (created by schema.sql)

---

**Last Updated:** April 24, 2026
