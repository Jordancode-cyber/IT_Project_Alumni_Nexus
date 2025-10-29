# 🚀 How to Start the Server

## The Problem

You're seeing this error:
```
❌ Failed to fetch
❌ Unable to connect to server at http://localhost:5001/api
```

**This means the backend server is NOT running.**

---

## Quick Fix (5 Steps)

### Step 1: Check if MongoDB is Running

```bash
mongosh
```

**If it connects:** Great! Type `exit` and continue to Step 2.

**If it fails:** Start MongoDB:

```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
# MongoDB should start automatically, or use Services app
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

Wait for installation to complete.

### Step 3: Seed the Database (First Time Only)

```bash
npm run seed
```

**Expected output:**
```
✅ MongoDB Connected: localhost
✅ Admin user created
✅ Created 8 alumni profiles
✅ Created 4 events
🎉 Database seeding completed successfully!
```

### Step 4: Start the Backend Server

**Keep this terminal open!**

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
✅ MongoDB Connected: localhost
```

**⚠️ DO NOT CLOSE THIS TERMINAL!** Leave it running.

### Step 5: Start the Frontend

**Open a NEW terminal** (keep backend terminal running!)

```bash
# Make sure you're in the project root (not in /server)
npm run dev
```

**Expected output:**
```
➜  Local:   http://localhost:5173/
```

---

## Verify It's Working

1. **Open browser:** http://localhost:5173
2. **Check bottom-left corner:**
   - ✅ Should show **GREEN** badge: "Production - Express + MongoDB"
   - ❌ Should NOT show yellow "Mock Mode"
3. **Check browser console (F12):**
   - ✅ Should see: `🔧 Backend Configuration: { BACKEND_MODE: 'production', API_URL: 'http://localhost:5001/api' }`
   - ✅ Should NOT see "Failed to fetch" errors
4. **Test login:**
   - Username: `root`
   - Password: `110022`
   - ✅ Should login successfully

---

## Terminal Setup

You need **TWO terminals running at the same time:**

### Terminal 1 - Backend (Keep Running)
```bash
cd server
npm start

# Shows:
# 🚀 Server running on port 5001
# ✅ MongoDB Connected
```

### Terminal 2 - Frontend (Keep Running)
```bash
# From project root
npm run dev

# Shows:
# ➜  Local:   http://localhost:5173/
```

---

## Still Not Working?

### Error: "Cannot find module 'express'"

**Solution:**
```bash
cd server
npm install
```

### Error: "MongoNetworkError"

**Solution:** MongoDB is not running
```bash
# macOS
brew services start mongodb-community

# Linux  
sudo systemctl start mongod

# Verify
mongosh  # Should connect
```

### Error: "Port 5001 already in use"

**Solution:** Something else is using port 5001
```bash
# Find what's using the port
lsof -i :5001

# Kill it
kill -9 <PID>

# Or change port in server/.env
PORT=5002
```

### Error: "Admin user not found"

**Solution:** Database not seeded
```bash
cd server
npm run seed
```

### Backend starts but crashes immediately

**Check terminal output for errors:**
- Missing environment variables
- MongoDB connection failed
- Invalid configuration

---

## Daily Startup (After First Setup)

Once everything is set up, you just need:

```bash
# Terminal 1
cd server
npm start

# Terminal 2 (new terminal)
npm run dev
```

That's it!

---

## Checklist

Before asking for help, verify:

- [ ] MongoDB is running (`mongosh` connects)
- [ ] Backend dependencies installed (`cd server && npm install`)
- [ ] Database is seeded (`cd server && npm run seed`)
- [ ] Backend server is running (Terminal 1 shows "Server running")
- [ ] Frontend is running (Terminal 2 shows "Local: http://localhost:5173")
- [ ] Browser shows green "Production" badge
- [ ] No errors in backend terminal
- [ ] No errors in frontend terminal
- [ ] No "Failed to fetch" in browser console

---

## Visual Guide

### ❌ Not Working (What You See Now)

**Browser:**
- Yellow badge: "Mock Mode" OR
- Error: "Failed to fetch"
- Alumni directory empty
- Events not loading

**Backend Terminal:**
- Not running OR
- Shows errors

### ✅ Working (What You Should See)

**Browser:**
- Green badge: "Production - Express + MongoDB"
- 8 alumni profiles visible
- 4 events visible
- Admin login works

**Backend Terminal:**
```
🚀 Server running on port 5001
✅ MongoDB Connected: localhost
```

**Frontend Terminal:**
```
➜  Local:   http://localhost:5173/
```

---

## Quick Test Commands

Run these to verify everything:

```bash
# 1. Test MongoDB
mongosh --eval "db.version()" --quiet

# 2. Test backend health
curl http://localhost:5001/health

# 3. Test API endpoint
curl http://localhost:5001/api/alumni

# 4. Check if backend is running
lsof -i :5001

# 5. Check if frontend is running
lsof -i :5173
```

All should succeed without errors.

---

**Need more help?** Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

**After you get it running:** See [USAGE_GUIDE.md](./USAGE_GUIDE.md) to learn features
