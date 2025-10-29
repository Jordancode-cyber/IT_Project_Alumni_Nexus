# ✅ Startup Checklist

## Before You Start

- [ ] MongoDB is installed
- [ ] Node.js v16+ is installed
- [ ] You have cloned the repository
- [ ] You are in the project directory

---

## First Time Setup

Run these commands once:

### 1. Install Backend Dependencies
```bash
cd server
npm install
```
- [ ] No errors during installation
- [ ] `node_modules` folder created in `/server`

### 2. Install Frontend Dependencies
```bash
cd ..  # Go back to project root
npm install
```
- [ ] No errors during installation
- [ ] `node_modules` folder created in project root

### 3. Check Environment Files
```bash
cat .env
cat server/.env
```
- [ ] Frontend `.env` exists
- [ ] Backend `server/.env` exists
- [ ] Both have correct values

### 4. Start MongoDB
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```
- [ ] No errors
- [ ] `mongosh` connects successfully

### 5. Seed Database
```bash
cd server
npm run seed
```
- [ ] ✅ Admin user created
- [ ] ✅ Created 8 alumni profiles
- [ ] ✅ Created 4 events

---

## Every Time You Start the App

### 1. Check MongoDB
```bash
mongosh
```
- [ ] Connects successfully
- [ ] Type `exit` to quit

### 2. Start Backend (Terminal 1)
```bash
cd server
npm start
```
**Expected:**
- [ ] `🚀 Server running on port 5001`
- [ ] `✅ MongoDB Connected: localhost`
- [ ] No errors
- [ ] **Keep this terminal running!**

### 3. Start Frontend (Terminal 2)
```bash
# From project root
npm run dev
```
**Expected:**
- [ ] `➜  Local:   http://localhost:5173/`
- [ ] No errors
- [ ] **Keep this terminal running!**

### 4. Check Browser
Open: http://localhost:5173

**Visual Checks:**
- [ ] Page loads without errors
- [ ] Bottom-left shows GREEN badge: "Production - Express + MongoDB"
- [ ] NOT showing yellow "Mock Mode"

**Console Checks (Press F12):**
- [ ] See: `🔧 Backend Configuration: { BACKEND_MODE: 'production', ... }`
- [ ] No red errors
- [ ] No "Failed to fetch" messages

**Functional Checks:**
- [ ] Click "Alumni" tab → See 8 profiles
- [ ] Click "Events" tab → See 4 events
- [ ] Click "Admin Login" → Can enter credentials
- [ ] Login with `root` / `110022` → Success ✅

---

## If Something Doesn't Work

### MongoDB Not Connecting?
```bash
# Start MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongod           # Linux

# Verify
mongosh
```
- [ ] Fixed

### Backend Won't Start?
```bash
# Check dependencies
cd server
npm install

# Check .env file
cat .env

# Try again
npm start
```
- [ ] Fixed

### Frontend Shows Errors?
```bash
# Check dependencies
npm install

# Check .env file
cat .env

# Restart
npm run dev
```
- [ ] Fixed

### Still Getting "Failed to fetch"?
```bash
# Verify backend is running
curl http://localhost:5001/health

# Should return JSON
```
- [ ] Backend responds
- [ ] Frontend connects

---

## Common Mistakes

❌ **Starting frontend before backend**
✅ **Always start backend first**

❌ **Closing terminal after starting backend**
✅ **Keep both terminals running**

❌ **Forgetting to start MongoDB**
✅ **Check MongoDB is running with `mongosh`**

❌ **Not being in the right directory**
✅ **Backend: cd server, Frontend: project root**

❌ **Using old/cached data**
✅ **Clear browser cache and localStorage**

---

## Success Indicators

### Terminal 1 (Backend)
```
╔════════════════════════════════════════╗
║   AlumniConnect Backend Server         ║
╚════════════════════════════════════════╝

🚀 Server running on port 5001
✅ MongoDB Connected: localhost

GET /api/alumni 200
GET /api/events 200
```

### Terminal 2 (Frontend)
```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
```

### Browser
- 🟢 Green badge: "Production - Express + MongoDB"
- 8 alumni profiles visible
- 4 events visible
- Admin login works

---

## Daily Workflow

1. **Start of day:**
   ```bash
   # Terminal 1
   cd server && npm start
   
   # Terminal 2
   npm run dev
   ```

2. **During development:**
   - Keep both terminals open
   - Monitor for errors
   - Check logs when something breaks

3. **End of day:**
   - Press `Ctrl+C` in both terminals
   - Close terminals
   - MongoDB can keep running (or stop it if you want)

---

## Quick Commands

| Task | Command |
|------|---------|
| Check MongoDB | `mongosh` |
| Start MongoDB | `brew services start mongodb-community` |
| Seed database | `cd server && npm run seed` |
| Start backend | `cd server && npm start` |
| Start frontend | `npm run dev` |
| Test backend | `curl http://localhost:5001/health` |
| Reset database | `cd server && npm run seed` |

---

## Emergency Reset

If everything is broken:

```bash
# 1. Stop all servers (Ctrl+C in both terminals)

# 2. Clear browser
# In browser console (F12):
localStorage.clear()

# 3. Restart MongoDB
brew services restart mongodb-community

# 4. Reseed database
cd server
npm run seed

# 5. Restart backend
npm start

# 6. Restart frontend (new terminal)
npm run dev

# 7. Hard refresh browser
# Ctrl+Shift+R or Cmd+Shift+R
```

---

## Verification Script

Run this to check everything:

```bash
# Make script executable
chmod +x verify.sh

# Run verification
./verify.sh
```

Should show all ✅ green checkmarks.

---

## Ready to Go?

Once all items are checked:

✅ MongoDB running  
✅ Backend running (Terminal 1)  
✅ Frontend running (Terminal 2)  
✅ Browser shows green badge  
✅ Alumni and events load  
✅ Admin login works  

**You're ready to use AlumniConnect! 🎉**

---

## Next Steps

1. **Learn the features:** [USAGE_GUIDE.md](./USAGE_GUIDE.md)
2. **Understand workflows:** [REGISTRATION_WORKFLOW.md](./REGISTRATION_WORKFLOW.md)
3. **Customize the app:** [designs/CUSTOMIZATION_EXAMPLES.md](./designs/CUSTOMIZATION_EXAMPLES.md)
4. **Deploy to production:** [BACKEND_SETUP.md](./BACKEND_SETUP.md)

---

**Print this checklist and keep it handy while developing!** 📋
