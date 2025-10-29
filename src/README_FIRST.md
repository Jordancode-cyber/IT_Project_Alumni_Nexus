# 👋 READ THIS FIRST!

## Are You Seeing This Error?

```
❌ API Request error: TypeError: Failed to fetch
❌ Error: Unable to connect to server
```

### YES! I'm seeing this error → Read below ⬇️

### NO, everything works → Go to [START_HERE.md](./START_HERE.md)

---

## The Problem

Your **backend server is not running**.

The app has 3 parts that all need to be running:
1. **MongoDB** (database) - Should be running in background
2. **Backend Server** (Express) - Needs to run in Terminal 1
3. **Frontend Server** (React) - Needs to run in Terminal 2

**You're missing step 2!** ⚠️

---

## The Solution (2 Minutes)

### Step 1: Check MongoDB

```bash
mongosh
```

**✅ If it connects:** Type `exit` and continue to Step 2

**❌ If it fails:** Start MongoDB first:
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows - Should auto-start
```

### Step 2: Start Backend (Terminal 1)

**Copy and paste these commands:**

```bash
cd server
npm install
npm run seed
npm start
```

**Expected output:**
```
🚀 Server running on port 5001
✅ MongoDB Connected: localhost
```

**⚠️ DO NOT CLOSE THIS TERMINAL!**

### Step 3: Start Frontend (Terminal 2)

**Open a NEW terminal, copy and paste:**

```bash
npm install
npm run dev
```

**Expected output:**
```
➜  Local:   http://localhost:5173/
```

**⚠️ KEEP THIS TERMINAL OPEN TOO!**

### Step 4: Check Browser

Open: http://localhost:5173

**✅ Should see:**
- Green badge: "Production - Express + MongoDB" (bottom-left)
- Alumni tab shows 8 profiles
- Events tab shows 4 events
- No errors in console (press F12)

**❌ If still broken:** See detailed guides below

---

## Detailed Help (If Quick Fix Didn't Work)

### For Quick Fixes:
1. **[FIX_NOW.md](./FIX_NOW.md)** - One-page solution ⭐
2. **[EXACT_STEPS.md](./EXACT_STEPS.md)** - Detailed steps with troubleshooting
3. **[VISUAL_ERROR_FIX.md](./VISUAL_ERROR_FIX.md)** - Visual diagrams

### For Complete Understanding:
4. **[SOLUTION_SUMMARY.md](./SOLUTION_SUMMARY.md)** - Why this happens
5. **[START_SERVER.md](./START_SERVER.md)** - Server startup guide
6. **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - All issues & solutions

### For Verification:
7. **[CHECKLIST.md](./CHECKLIST.md)** - Startup checklist
8. **[CHECK_SETUP.md](./CHECK_SETUP.md)** - Health checks
9. Run: `./verify.sh` (automated verification)

---

## Common Issues

### "Cannot find module 'express'"

You're in the wrong directory or haven't installed dependencies.

```bash
cd server
npm install
npm start
```

### "MongoNetworkError"

MongoDB is not running.

```bash
# Start MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongod           # Linux

# Verify
mongosh
```

### "Port 5001 already in use"

Something else is using port 5001.

```bash
# Find what's using it
lsof -i :5001

# Kill it
kill -9 <PID>

# Try again
npm start
```

### Still shows "Mock Mode" (yellow badge)

Frontend config is wrong or not restarted.

```bash
# Check .env file
cat .env
# Should show: VITE_BACKEND_MODE=production

# Restart frontend (Terminal 2)
# Press Ctrl+C, then:
npm run dev
```

---

## What You Need

### Running Services:
- [ ] MongoDB (background)
- [ ] Backend server (Terminal 1 - port 5001)
- [ ] Frontend server (Terminal 2 - port 5173)

### Visual Confirmation:
- [ ] Terminal 1 shows "Server running on port 5001"
- [ ] Terminal 2 shows "Local: http://localhost:5173"
- [ ] Browser shows green "Production" badge
- [ ] 8 alumni profiles visible
- [ ] 4 events visible

---

## Quick Reference

### Daily Startup (After First Time):
```bash
# Terminal 1
cd server && npm start

# Terminal 2
npm run dev
```

### Verify Backend is Running:
```bash
curl http://localhost:5001/health
# Should return JSON: {"status":"ok",...}
```

### Reset Everything:
```bash
# Stop both servers (Ctrl+C)
# Clear browser: localStorage.clear() in console
cd server && npm run seed
cd server && npm start  # Terminal 1
npm run dev             # Terminal 2
```

---

## Success Indicators

### ✅ Working:
- 2 terminals running
- Green badge in browser
- Alumni showing (8 profiles)
- Events showing (4 events)
- Admin login works (root/110022)
- No console errors

### ❌ Not Working:
- Only 1 terminal running
- Yellow "Mock Mode" badge
- "Failed to fetch" errors
- No alumni/events showing
- Can't login

---

## After You Fix It

Once the error is resolved:

1. **Learn the app:** [USAGE_GUIDE.md](./USAGE_GUIDE.md)
2. **Understand workflows:** [REGISTRATION_WORKFLOW.md](./REGISTRATION_WORKFLOW.md)
3. **Explore features:** [README.md](./README.md)
4. **Customize:** [designs/CUSTOMIZATION_EXAMPLES.md](./designs/CUSTOMIZATION_EXAMPLES.md)

---

## Documentation Navigation

### By Priority:
1. 🚨 **Error Fixes** - You are here!
2. 📘 **[START_HERE.md](./START_HERE.md)** - First-time setup
3. 📖 **[README.md](./README.md)** - Main documentation
4. 📚 **[DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)** - All docs

### By Task:
- **Fixing errors:** [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
- **Starting server:** [START_SERVER.md](./START_SERVER.md)
- **Verifying setup:** [CHECK_SETUP.md](./CHECK_SETUP.md)
- **Learning features:** [USAGE_GUIDE.md](./USAGE_GUIDE.md)

---

## TL;DR (Summary)

**Problem:** Backend not running  
**Fix:** `cd server && npm start` in Terminal 1  
**Keep running:** Don't close that terminal  
**Also need:** Frontend running in Terminal 2 (`npm run dev`)  
**Verify:** http://localhost:5173 shows green badge  

**For details:** See [FIX_NOW.md](./FIX_NOW.md)

---

## Still Stuck?

1. Read [EXACT_STEPS.md](./EXACT_STEPS.md) - Detailed guide
2. Try [VISUAL_ERROR_FIX.md](./VISUAL_ERROR_FIX.md) - Visual guide
3. Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Common issues
4. Run `./verify.sh` - Automated checks

**The error will be fixed once you start the backend server!** 🎉

---

**Next:** Once fixed, go to [START_HERE.md](./START_HERE.md) to learn the application.
