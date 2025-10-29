# Backend Setup Guide

## Overview

AlumniConnect now has a complete **Express + MongoDB** backend implementation that replaces the mock mode with a fully functional database-driven system.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (v4.4 or higher)
  - Install locally: https://www.mongodb.com/try/download/community
  - Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

## Quick Start

### 1. Install MongoDB

#### Option A: Local MongoDB Installation

**macOS (using Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Debian:**
```bash
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

**Windows:**
- Download from https://www.mongodb.com/try/download/community
- Run the installer
- MongoDB should start automatically as a service

#### Option B: MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a free cluster
4. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/alumniconnect`)
5. Update `/server/.env` with your connection string

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

The `.env` file has already been created at `/server/.env`. Verify it contains:

```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/alumniconnect
JWT_SECRET=alumniconnect_super_secret_key_2025_change_in_production
ADMIN_USERNAME=root
ADMIN_PASSWORD=110022
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:5174
```

**For MongoDB Atlas**, replace the `MONGODB_URI` with your connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/alumniconnect?retryWrites=true&w=majority
```

### 4. Seed the Database

This will create the admin user, sample alumni profiles, and events:

```bash
cd server
npm run seed
```

Expected output:
```
✅ MongoDB Connected
🌱 Starting database seed...

✅ Admin user created
✅ Created 8 alumni profiles
✅ Created 4 events

🎉 Database seeding completed successfully!

Test Credentials:
  Admin: root / 110022
  Alumni: 8 profiles available

👋 Database connection closed
```

### 5. Start the Backend Server

```bash
cd server
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

Expected output:
```
╔════════════════════════════════════════╗
║   AlumniConnect Backend Server         ║
╚════════════════════════════════════════╝

🚀 Server running on port 5001
📍 API Base URL: http://localhost:5001/api
🏥 Health Check: http://localhost:5001/health
🌍 Environment: development

Available endpoints:
  POST   /api/admin-login
  POST   /api/student-login
  POST   /api/register-student
  GET    /api/admin/registrations
  POST   /api/admin/approve-registration
  POST   /api/admin/reject-registration
  GET    /api/alumni
  GET    /api/alumni/:id
  GET    /api/events
  POST   /api/mentorship-requests
  POST   /api/sessions

✅ MongoDB Connected: localhost
📊 Database: alumniconnect
```

### 6. Configure Frontend

The frontend `.env` file has been created at `/.env`:

```env
VITE_API_URL=http://localhost:5001/api
VITE_MODE=production
VITE_BACKEND_MODE=production
```

**To switch between modes:**
- **Production Mode** (real backend): `VITE_BACKEND_MODE=production`
- **Mock Mode** (no backend): `VITE_BACKEND_MODE=mock`

### 7. Start the Frontend

In a **new terminal window**:

```bash
# From the root directory (not /server)
npm install  # if you haven't already
npm run dev
```

The app will be available at: http://localhost:5173

## Verification

### 1. Check Backend Health

Visit: http://localhost:5001/health

You should see:
```json
{
  "status": "ok",
  "timestamp": "2025-10-29T...",
  "mode": "production",
  "database": "MongoDB"
}
```

### 2. Check Frontend Connection

1. Open the app at http://localhost:5173
2. Look at the bottom-left corner for the status badge
3. You should see: **"Production - Express + MongoDB"** (green badge)

### 3. Test Admin Login

1. Click "Admin Login"
2. Enter credentials:
   - Username: `root`
   - Password: `110022`
3. You should see the Admin Dashboard

### 4. Test Student Registration

1. Go to "Student Login" → "Register Now"
2. Fill in the registration form
3. Submit the registration
4. As admin, you'll see a notification
5. Approve the registration
6. Wait 5 minutes, then the student can login

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongoNetworkError: connect ECONNREFUSED"**

Solution:
```bash
# Check if MongoDB is running
sudo systemctl status mongod  # Linux
brew services list  # macOS

# Start MongoDB
sudo systemctl start mongod  # Linux
brew services start mongodb-community  # macOS
```

### Port Already in Use

**Error: "EADDRINUSE: address already in use :::5001"**

Solution:
```bash
# Find process using port 5001
lsof -i :5001  # macOS/Linux
netstat -ano | findstr :5001  # Windows

# Kill the process or change the port in /server/.env
PORT=5002
```

### CORS Errors

**Error: "Access to fetch has been blocked by CORS policy"**

Solution: Add your frontend URL to `CORS_ORIGINS` in `/server/.env`:
```env
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:5174
```

### JWT Token Issues

**Error: "Invalid or expired token"**

Solution: Clear localStorage and login again:
```javascript
// In browser console
localStorage.clear();
```

## Database Management

### View Data in MongoDB

**Using MongoDB Compass (GUI):**
1. Download: https://www.mongodb.com/products/compass
2. Connect to: `mongodb://localhost:27017`
3. Browse the `alumniconnect` database

**Using MongoDB Shell:**
```bash
mongosh
use alumniconnect
db.admins.find()
db.registrations.find()
db.alumni.find()
db.events.find()
```

### Reset Database

```bash
cd server
npm run seed
```

This will clear all data and reseed with fresh sample data.

## Production Deployment

### Environment Variables for Production

Create a new `.env` file for production:

```env
NODE_ENV=production
PORT=5001
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/alumniconnect
JWT_SECRET=use_a_very_strong_secret_key_here
ADMIN_USERNAME=admin
ADMIN_PASSWORD=secure_password_here
CORS_ORIGINS=https://your-frontend-domain.com
```

### Deploy Backend

**Option 1: Heroku**
```bash
cd server
heroku create alumniconnect-api
heroku addons:create mongolab:sandbox
git push heroku main
```

**Option 2: DigitalOcean App Platform**
1. Connect your GitHub repo
2. Select `/server` as the source directory
3. Add environment variables
4. Deploy

**Option 3: AWS EC2 + MongoDB Atlas**
1. Launch EC2 instance
2. Install Node.js
3. Clone repo and install dependencies
4. Use PM2 for process management
5. Use MongoDB Atlas for database

### Update Frontend for Production

In `/.env`:
```env
VITE_API_URL=https://your-backend-api.com/api
VITE_BACKEND_MODE=production
```

## API Documentation

Complete API documentation is available in `/backend-spec/API_SPECIFICATION.md`

### Key Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/admin-login` | Admin authentication | No |
| POST | `/api/student-login` | Student/Alumni login | No |
| POST | `/api/register-student` | New registration | No |
| GET | `/api/admin/registrations` | Get all registrations | Admin |
| POST | `/api/admin/approve-registration` | Approve registration | Admin |
| POST | `/api/admin/reject-registration` | Reject registration | Admin |
| GET | `/api/alumni` | Get all alumni | Optional |
| GET | `/api/alumni/:id` | Get single alumni | Optional |
| GET | `/api/events` | Get all events | Optional |
| POST | `/api/mentorship-requests` | Submit mentorship request | Student |
| POST | `/api/sessions` | Schedule session | Student |

## Support

If you encounter any issues:

1. Check the server console for error messages
2. Check the browser console for frontend errors
3. Verify MongoDB is running: `mongosh`
4. Check environment variables are set correctly
5. Review the logs for detailed error information

## Next Steps

- ✅ Backend is running with Express + MongoDB
- ✅ Frontend is connected to the real backend
- ✅ Complete registration workflow is functional
- ✅ Admin dashboard works with real data
- ✅ 5-minute delay system is enforced

You can now:
1. Test the complete registration workflow
2. Create and manage events
3. Browse the alumni directory
4. Submit mentorship requests
5. Schedule sessions

Enjoy your fully functional AlumniConnect application! 🎉
