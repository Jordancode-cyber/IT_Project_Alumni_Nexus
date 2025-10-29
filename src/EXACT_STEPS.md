# 📋 EXACT STEPS TO FIX "FAILED TO FETCH" ERROR

## Current Problem

You're seeing:
```
❌ API Request error: TypeError: Failed to fetch
❌ Error: Unable to connect to server. Make sure backend is running at http://localhost:5001/api
```

**ROOT CAUSE:** The backend server is not running.

---

## Solution: Start the Backend Server

Follow these exact steps in order:

---

### STEP 1: Open Terminal 1 (Backend)

```bash
# Navigate to server directory
cd server

# Install dependencies (if not already done)
npm install
```

**Wait for it to finish.** You should see:
```
added XXX packages
```

---

### STEP 2: Seed Database (First Time Only)

Still in Terminal 1:

```bash
npm run seed
```

**Expected output:**
```
✅ MongoDB Connected: localhost
🌱 Starting database seed...
✅ Admin user created
✅ Created 8 alumni profiles
✅ Created 4 events
🎉 Database seeding completed successfully!
```

**If you see "MongoNetworkError":**
```bash
# MongoDB is not running. Start it:

# macOS:
brew services start mongodb-community

# Linux:
sudo systemctl start mongod

# Then try npm run seed again
```

---

### STEP 3: Start Backend Server

Still in Terminal 1:

```bash
npm start
```

**Expected output:**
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
```

**⚠️ CRITICAL: DO NOT CLOSE THIS TERMINAL!**

**Leave it running. You should see "Server running on port 5001".**

---

### STEP 4: Open Terminal 2 (Frontend)

**Open a NEW terminal window/tab.**

Make sure you're in the **project root** (not in /server):

```bash
# If you're in server/, go back:
cd ..

# Verify you're in the right place:
pwd
# Should show: /path/to/alumniconnect (NOT /path/to/alumniconnect/server)

# Install dependencies if needed:
npm install

# Start frontend:
npm run dev
```

**Expected output:**
```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**⚠️ KEEP THIS TERMINAL RUNNING TOO!**

---

### STEP 5: Open Browser and Test

1. **Open:** http://localhost:5173

2. **Check bottom-left corner:**
   - ✅ Should see: **GREEN badge** "Production - Express + MongoDB"
   - ❌ Should NOT see: Yellow "Mock Mode"

3. **Open browser console (Press F12):**
   - Look for: `🔧 Backend Configuration: { BACKEND_MODE: 'production', API_URL: 'http://localhost:5001/api' }`
   - Should NOT see any "Failed to fetch" errors

4. **Test functionality:**
   - Click on "Alumni" tab
   - Should see 8 alumni profiles
   - Click on "Events" tab  
   - Should see 4 events
   - Try admin login:
     - Username: `root`
     - Password: `110022`
   - Should login successfully ✅

---

## Visual Checklist

### Terminal 1 (Backend) - Should show:
```
🚀 Server running on port 5001
✅ MongoDB Connected: localhost

[Date] GET /api/alumni 200
[Date] GET /api/events 200
```

### Terminal 2 (Frontend) - Should show:
```
➜  Local:   http://localhost:5173/
```

### Browser - Should show:
- Bottom-left: 🟢 Green "Production - Express + MongoDB" badge
- Alumni tab: 8 profiles
- Events tab: 4 events
- No errors in console

---

## What If It Still Doesn't Work?

### Error: "Cannot find module 'express'"

**You're in the wrong directory or dependencies aren't installed.**

```bash
cd server
npm install
npm start
```

### Error: "MongoNetworkError: connect ECONNREFUSED"

**MongoDB is not running.**

```bash
# Check if MongoDB is running:
mongosh

# If it fails, start MongoDB:
# macOS:
brew services start mongodb-community

# Linux:
sudo systemctl start mongod

# Verify it's running:
mongosh
# Should connect. Type 'exit' to quit.

# Now try starting backend again:
cd server
npm start
```

### Error: "listen EADDRINUSE: address already in use :::5001"

**Port 5001 is already being used by another process.**

```bash
# Find what's using port 5001:
lsof -i :5001

# Kill that process:
kill -9 <PID>

# Or change the port in server/.env:
# Edit server/.env and change:
# PORT=5002

# Then start backend again:
npm start
```

### Backend starts but crashes immediately

**Check the error message in Terminal 1.**

Common issues:
- Missing .env file in /server directory
- Invalid MongoDB connection string
- Missing environment variables

**Solution:**
```bash
# Make sure server/.env exists:
ls -la server/.env

# If missing, create it with:
cat > server/.env << 'EOF'
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/alumniconnect
JWT_SECRET=alumniconnect_super_secret_key_2025_change_in_production
ADMIN_USERNAME=root
ADMIN_PASSWORD=110022
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:5174
EOF

# Then try again:
npm start
```

### Still showing "Mock Mode" instead of "Production"

**Frontend .env is not configured correctly.**

```bash
# Check frontend .env:
cat .env

# Should show:
# VITE_BACKEND_MODE=production
# VITE_API_URL=http://localhost:5001/api
# VITE_MODE=production

# If wrong, fix it:
cat > .env << 'EOF'
VITE_BACKEND_MODE=production
VITE_API_URL=http://localhost:5001/api
VITE_MODE=production
EOF

# Restart frontend (in Terminal 2):
# Press Ctrl+C to stop
npm run dev
```

---

## Summary

**What you need running:**

1. **MongoDB** (running in background)
2. **Backend server** (Terminal 1, showing "Server running on port 5001")
3. **Frontend server** (Terminal 2, showing "Local: http://localhost:5173")

**Commands to start everything:**

```bash
# Terminal 1 (Backend):
cd server
npm install          # First time only
npm run seed         # First time only
npm start            # Keep running

# Terminal 2 (Frontend):
npm install          # First time only
npm run dev          # Keep running
```

**How to verify it's working:**
- Open http://localhost:5173
- See green badge: "Production - Express + MongoDB"
- Alumni tab shows 8 profiles
- Events tab shows 4 events
- Admin login works (root/110022)

---

## After First Setup

Once everything is working, daily startup is simple:

```bash
# Terminal 1:
cd server && npm start

# Terminal 2:
npm run dev
```

That's it!

---

## Quick Health Check

Run this command to test if backend is responding:

```bash
curl http://localhost:5001/health
```

**Should return:**
```json
{"status":"ok","timestamp":"...","mode":"production","database":"MongoDB"}
```

**If it fails with "Failed to connect":**
- Backend is not running
- Go to Terminal 1 and start it: `cd server && npm start`

---

## Need More Help?

1. **[START_SERVER.md](./START_SERVER.md)** - Detailed server startup guide
2. **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Common issues and solutions
3. **[CHECK_SETUP.md](./CHECK_SETUP.md)** - Setup verification checklist

---

**The key point:** You need to keep the backend server running in Terminal 1. If you close that terminal or stop the server (Ctrl+C), you'll get "Failed to fetch" errors again.
