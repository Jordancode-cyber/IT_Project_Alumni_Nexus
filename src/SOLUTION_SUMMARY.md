# 🎯 Solution Summary - "Failed to fetch" Error

## Executive Summary

**Problem:** `TypeError: Failed to fetch` when trying to connect to backend

**Root Cause:** Backend Express server is not running

**Solution:** Start the backend server in Terminal 1, keep it running

**Time to Fix:** 2 minutes

---

## What Was Wrong

Your AlumniConnect application is trying to connect to a backend API server at `http://localhost:5001/api`, but nothing is listening on that port because the backend server hasn't been started.

### The Architecture

```
Browser (Frontend)
    ↓ makes API calls
Backend Server (Express)
    ↓ queries
Database (MongoDB)
```

**All three layers need to be running!**

---

## The Complete Solution

### Step 1: Ensure MongoDB is Running

```bash
# Check if MongoDB is running
mongosh

# If it connects, you're good. Type 'exit' to quit.

# If it fails, start MongoDB:
brew services start mongodb-community  # macOS
sudo systemctl start mongod           # Linux
```

### Step 2: Start Backend Server (Terminal 1)

```bash
cd server
npm install          # First time only
npm run seed         # First time only
npm start            # Every time

# Expected output:
# 🚀 Server running on port 5001
# ✅ MongoDB Connected: localhost
```

**⚠️ CRITICAL: Leave this terminal running!**

### Step 3: Start Frontend (Terminal 2)

```bash
# From project root (not inside /server)
npm install          # First time only
npm run dev          # Every time

# Expected output:
# ➜  Local:   http://localhost:5173/
```

**⚠️ Leave this terminal running too!**

### Step 4: Verify in Browser

1. Open http://localhost:5173
2. Check bottom-left corner for GREEN badge: "Production - Express + MongoDB"
3. Test: Click Alumni tab → should show 8 profiles
4. Test: Click Events tab → should show 4 events
5. Test: Admin login with `root` / `110022` → should work

---

## Why This Happens

### Common Scenarios

1. **First time running the app**
   - You haven't started the backend yet
   - Solution: Follow setup steps above

2. **Closed the terminal**
   - Backend was running but you closed the terminal
   - Solution: Restart backend in new terminal

3. **Computer restarted**
   - Backend doesn't auto-start on reboot
   - Solution: Start backend again

4. **Only started frontend**
   - Frontend is running but backend isn't
   - Solution: Start backend in separate terminal

---

## Visual Indicators

### ❌ Not Working (What You're Seeing Now)

**Browser:**
- Yellow "Mock Mode" badge OR error messages
- Failed to fetch errors in console (F12)
- No alumni or events showing
- Can't login

**Terminals:**
- Only 1 terminal running (frontend)
- No terminal showing "Server running on port 5001"

### ✅ Working (What You Should See)

**Browser:**
- Green "Production - Express + MongoDB" badge
- 8 alumni profiles visible
- 4 events visible
- Admin login works
- No errors in console

**Terminals:**
- Terminal 1: Shows "🚀 Server running on port 5001"
- Terminal 2: Shows "➜ Local: http://localhost:5173/"
- Both terminals still open and running

---

## Files Created to Help You

We've created comprehensive documentation:

### Quick Fixes (Start Here!)
1. **[FIX_NOW.md](./FIX_NOW.md)** - One-page quick fix ⭐
2. **[EXACT_STEPS.md](./EXACT_STEPS.md)** - Step-by-step guide ⭐
3. **[VISUAL_ERROR_FIX.md](./VISUAL_ERROR_FIX.md)** - Visual diagrams

### Setup Guides
4. **[START_SERVER.md](./START_SERVER.md)** - How to start server
5. **[START_HERE.md](./START_HERE.md)** - Complete setup guide
6. **[CHECKLIST.md](./CHECKLIST.md)** - Startup checklist

### Troubleshooting
7. **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - All issues & solutions
8. **[CHECK_SETUP.md](./CHECK_SETUP.md)** - Verify your setup
9. **[ERROR_RESOLUTION.md](./ERROR_RESOLUTION.md)** - Error details

### Reference
10. **[QUICK_COMMANDS.md](./QUICK_COMMANDS.md)** - All commands
11. **[SYSTEM_OVERVIEW.md](./SYSTEM_OVERVIEW.md)** - System architecture
12. **[DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)** - All docs

---

## Quick Reference Commands

### First Time Setup
```bash
# 1. Install MongoDB (one time)
brew install mongodb-community  # macOS
brew services start mongodb-community

# 2. Install dependencies (one time)
cd server && npm install
cd .. && npm install

# 3. Seed database (one time)
cd server && npm run seed
```

### Every Time You Use The App
```bash
# Terminal 1 - Backend
cd server && npm start

# Terminal 2 - Frontend  
npm run dev
```

### Verify Everything Works
```bash
# Test MongoDB
mongosh

# Test backend
curl http://localhost:5001/health

# Test frontend
curl http://localhost:5173
```

---

## Common Mistakes to Avoid

| ❌ Don't Do This | ✅ Do This Instead |
|------------------|-------------------|
| Close backend terminal | Keep it running |
| Start only frontend | Start both backend and frontend |
| Forget to start MongoDB | Check `mongosh` connects |
| Run `npm start` in project root | Run it in `/server` directory |
| Close terminals while using app | Keep both terminals open |

---

## Environment Variables (Already Set)

Your `.env` files have been configured:

**Frontend (/.env):**
```env
VITE_BACKEND_MODE=production
VITE_API_URL=http://localhost:5001/api
VITE_MODE=production
```

**Backend (/server/.env):**
```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/alumniconnect
JWT_SECRET=alumniconnect_super_secret_key_2025_change_in_production
ADMIN_USERNAME=root
ADMIN_PASSWORD=110022
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:5174
```

These are correct. You don't need to change them.

---

## Troubleshooting Quick Tips

### Issue: Backend won't start

**Error:** `Cannot find module 'express'`
```bash
cd server
npm install
npm start
```

**Error:** `MongoNetworkError`
```bash
brew services start mongodb-community
mongosh  # verify it connects
cd server && npm start
```

**Error:** `Port 5001 already in use`
```bash
lsof -i :5001
kill -9 <PID>
npm start
```

### Issue: Frontend shows Mock Mode

**Your `.env` might be wrong or frontend needs restart**
```bash
# Check .env
cat .env
# Should show: VITE_BACKEND_MODE=production

# If wrong, fix it, then:
# Press Ctrl+C in Terminal 2
npm run dev
```

### Issue: No alumni/events showing

**Database not seeded**
```bash
cd server
npm run seed
# Restart backend:
npm start
```

---

## Daily Workflow

### Morning (Starting Work)
1. Open Terminal 1 → `cd server && npm start`
2. Open Terminal 2 → `npm run dev`
3. Open browser → http://localhost:5173
4. Start coding! 🚀

### During Work
- Keep both terminals visible
- Monitor for errors
- Check backend logs when something breaks

### Evening (Stopping Work)
1. Press `Ctrl+C` in Terminal 1 (backend)
2. Press `Ctrl+C` in Terminal 2 (frontend)
3. Close terminals
4. MongoDB can keep running (optional to stop)

---

## Next Steps After Fixing

Once the error is resolved:

1. **Explore Features**
   - Browse alumni directory
   - View events
   - Test registration workflow
   - Try mentorship requests

2. **Learn the System**
   - Read [USAGE_GUIDE.md](./USAGE_GUIDE.md)
   - Review [REGISTRATION_WORKFLOW.md](./REGISTRATION_WORKFLOW.md)
   - Check [SYSTEM_OVERVIEW.md](./SYSTEM_OVERVIEW.md)

3. **Customize**
   - Modify colors and branding
   - Add your own data
   - Create new features

4. **Deploy**
   - Set up production environment
   - Use MongoDB Atlas
   - Deploy to cloud platform

---

## Success Criteria

You'll know everything is working when:

✅ Two terminals are running (backend + frontend)  
✅ Browser shows green "Production" badge  
✅ Alumni tab shows 8 profiles  
✅ Events tab shows 4 events  
✅ Admin login works (root/110022)  
✅ No errors in browser console  
✅ No "Failed to fetch" messages  

---

## Support Resources

### Documentation
- All docs listed in [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)
- Quick fixes in [FIX_NOW.md](./FIX_NOW.md)
- Detailed help in [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

### Verification
- Use [CHECKLIST.md](./CHECKLIST.md) to verify setup
- Run `./verify.sh` script (if on macOS/Linux)
- Check [CHECK_SETUP.md](./CHECK_SETUP.md)

### Learning
- System architecture: [SYSTEM_OVERVIEW.md](./SYSTEM_OVERVIEW.md)
- API reference: [backend-spec/API_SPECIFICATION.md](./backend-spec/API_SPECIFICATION.md)
- Database schema: [backend-spec/DATABASE_SCHEMA.md](./backend-spec/DATABASE_SCHEMA.md)

---

## TL;DR (Too Long; Didn't Read)

**Problem:** Backend not running

**Fix:**
```bash
# Terminal 1
cd server && npm start

# Terminal 2
npm run dev
```

**Verify:** Open http://localhost:5173, see green badge

**Details:** See [FIX_NOW.md](./FIX_NOW.md)

---

## Final Note

The "Failed to fetch" error is **not a bug** - it's simply because the backend server needs to be started. This is normal for full-stack applications. You need to run both the backend and frontend servers simultaneously.

Once you understand this pattern, starting the app becomes second nature:
1. Start backend → 2. Start frontend → 3. Use app

**That's it!** 🎉

---

**Still stuck?** Check [EXACT_STEPS.md](./EXACT_STEPS.md) for detailed instructions with screenshots and explanations.
