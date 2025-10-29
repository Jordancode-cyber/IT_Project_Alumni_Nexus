# 🚀 Run AlumniConnect Application

## Prerequisites Checklist

- [ ] Node.js installed (v16+)
- [ ] MongoDB installed and running
- [ ] Dependencies installed

## Step-by-Step Startup

### Step 1: Start MongoDB

**Choose one option:**

**Option A - Local MongoDB:**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
# MongoDB runs automatically as a service
```

**Option B - MongoDB Atlas (Cloud):**
- Already configured in `/server/.env`
- No action needed

### Step 2: Start Backend Server

**Open Terminal 1:**
```bash
cd server
npm install        # First time only
npm run seed       # First time only - creates sample data
npm start          # Or: npm run dev for auto-reload
```

**Wait for:**
```
✅ MongoDB Connected: localhost
🚀 Server running on port 5001
```

**Test backend:** Open http://localhost:5001/health
- Should show: `{"status":"ok","mode":"production"}`

### Step 3: Start Frontend

**Open Terminal 2:**
```bash
# From project root (not /server directory)
npm install        # First time only
npm run dev
```

**Wait for:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

**Open app:** http://localhost:5173

### Step 4: Verify Connection

1. Look at bottom-left corner of app
2. Should show: **"Production - Express + MongoDB"** (green badge)
3. If it shows "Mock Mode", check your `.env` file

## Test the Application

### Test Admin Flow

1. Click **"Admin Login"**
2. Enter:
   - Username: `root`
   - Password: `110022`
3. Click **"Login"**
4. Should see Admin Dashboard with 0 pending registrations

### Test Student Registration Flow

1. Click **"Student Login"**
2. Click **"Register Now"**
3. Fill in registration form:
   - Name: `Test Student`
   - Registration Number: `2025/TEST/001`
   - Program: `Bachelor of IT`
   - Year: `2025`
   - Category: `Student`
   - Gender: `Male`
4. Click **"Register"**
5. Should see success message

### Test Admin Approval Flow

1. As admin, you'll see a notification bell with badge "1"
2. Click the bell icon
3. See the pending registration
4. Click **"Approve"**
5. Enter email: `test@example.com`
6. Click **"Approve Registration"**
7. Should see confirmation with 5-minute wait message

### Test Student Login After Approval

1. Wait 5 minutes ⏰
2. Go to **"Student Login"**
3. Enter Registration Number: `2025/TEST/001`
4. Click **"Login"**
5. Should see Student Dashboard

### Test Alumni Directory

1. Click **"Browse Alumni"** or **"Alumni"** tab
2. Should see 8 sample alumni profiles
3. Click on any profile to view details
4. Click **"Request Mentorship"** to test mentorship request

### Test Events

1. Click **"Events"** tab
2. Should see 4 upcoming events
3. Events include networking, workshops, seminars, and career fairs

## Troubleshooting

### Backend Won't Start

**Error: "MongoNetworkError: connect ECONNREFUSED"**
```bash
# Check MongoDB status
mongosh

# If it fails, start MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongod           # Linux
```

**Error: "Port 5001 already in use"**
```bash
# Find and kill process
lsof -i :5001                         # macOS/Linux
kill -9 <PID>

# Or change port in /server/.env
PORT=5002
```

### Frontend Shows "Mock Mode"

Check `/.env` file:
```env
VITE_BACKEND_MODE=production  # Should be 'production', not 'mock'
VITE_API_URL=http://localhost:5001/api
```

After changing, restart frontend:
```bash
# Stop with Ctrl+C, then:
npm run dev
```

### "Failed to fetch" Errors

1. Make sure backend is running (check Terminal 1)
2. Check http://localhost:5001/health
3. Check browser console for CORS errors
4. Verify `CORS_ORIGINS` in `/server/.env` includes your frontend URL

### No Data Showing

```bash
# Reseed the database
cd server
npm run seed
```

## Development Workflow

### Adding New Features

1. Backend changes in `/server` → restart backend
2. Frontend changes in components → auto-reload
3. Environment changes in `.env` → restart both

### Viewing Database

**MongoDB Compass (GUI):**
- Download: https://www.mongodb.com/products/compass
- Connect to: `mongodb://localhost:27017`
- Database: `alumniconnect`

**MongoDB Shell:**
```bash
mongosh
use alumniconnect
db.registrations.find().pretty()
db.alumni.find().pretty()
db.events.find().pretty()
```

### Reset Everything

```bash
# Stop both servers (Ctrl+C in both terminals)
# Clear localStorage in browser
localStorage.clear()

# Reseed database
cd server
npm run seed

# Restart servers
# Terminal 1: npm start
# Terminal 2: npm run dev
```

## Quick Reference

| Action | Command | Terminal |
|--------|---------|----------|
| Start Backend | `cd server && npm start` | Terminal 1 |
| Start Frontend | `npm run dev` | Terminal 2 |
| Seed Database | `cd server && npm run seed` | Terminal 1 |
| View Logs | Check terminal output | Both |
| Stop Server | `Ctrl + C` | Both |

## Environment Modes

### Production Mode (Real Backend)
```env
# /.env
VITE_BACKEND_MODE=production
```
- Uses Express + MongoDB
- All data persisted
- Full authentication
- 5-minute delay enforced

### Mock Mode (No Backend)
```env
# /.env
VITE_BACKEND_MODE=mock
```
- No backend needed
- Uses localStorage
- Pre-loaded sample data
- Instant testing

## Port Reference

| Service | Port | URL |
|---------|------|-----|
| Frontend | 5173 | http://localhost:5173 |
| Backend API | 5001 | http://localhost:5001/api |
| MongoDB | 27017 | mongodb://localhost:27017 |

## Default Credentials

**Admin:**
- Username: `root`
- Password: `110022`

**Sample Alumni:**
- 8 profiles available in database
- View in Alumni Directory after seeding

## Status Indicators

**Bottom-left badge:**
- 🟢 Green "Production" = Connected to real backend
- 🟡 Yellow "Mock Mode" = Using mock data

## Need Help?

1. Check `/BACKEND_SETUP.md` for detailed setup
2. Check `/backend-spec/` for API documentation
3. Check browser console for errors
4. Check server terminal for backend logs
5. Verify MongoDB is running: `mongosh`

---

**Happy developing! 🎉**
