# ✅ AlumniConnect Startup Checklist

## Prerequisites

### Required Software
- [ ] Node.js v16 or higher installed
  - Check: `node --version`
  - Download: https://nodejs.org

- [ ] npm v8 or higher installed
  - Check: `npm --version`

- [ ] MongoDB installed (for production mode)
  - Check: `mongosh`
  - Download: https://www.mongodb.com/try/download/community
  - Or use MongoDB Atlas (cloud)

### Optional (Recommended)
- [ ] MongoDB Compass (Database GUI)
  - Download: https://www.mongodb.com/products/compass
- [ ] Git installed
  - Check: `git --version`

## Installation Steps

### 1. Clone/Download Project
```bash
# If using Git
git clone <your-repo-url>
cd alumniconnect

# Or download and extract ZIP
```

### 2. Install Frontend Dependencies
```bash
# From project root
npm install
```
**Expected:** No errors, package.json dependencies installed

### 3. Install Backend Dependencies
```bash
cd server
npm install
cd ..
```
**Expected:** No errors, server/package.json dependencies installed

### 4. Configure Environment Variables

#### Frontend Environment (/.env)
- [ ] File exists at `/.env`
- [ ] Contains:
```env
VITE_API_URL=http://localhost:5001/api
VITE_MODE=production
VITE_BACKEND_MODE=production
```

#### Backend Environment (/server/.env)
- [ ] File exists at `/server/.env`
- [ ] Contains:
```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/alumniconnect
JWT_SECRET=alumniconnect_super_secret_key_2025_change_in_production
ADMIN_USERNAME=root
ADMIN_PASSWORD=110022
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:5174
```

**For MongoDB Atlas:**
- [ ] Replace `MONGODB_URI` with your Atlas connection string
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/alumniconnect
```

## Startup Procedure

### Step 1: Start MongoDB

**Local MongoDB:**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows - Already running as service
```

- [ ] MongoDB is running
- [ ] Verify: `mongosh` connects successfully

**MongoDB Atlas:**
- [ ] Cluster is active
- [ ] Connection string is correct in `/server/.env`
- [ ] IP address is whitelisted

### Step 2: Seed Database (First Time Only)

```bash
cd server
npm run seed
```

**Expected Output:**
```
✅ MongoDB Connected: localhost
🌱 Starting database seed...
✅ Admin user created
✅ Created 8 alumni profiles
✅ Created 4 events
🎉 Database seeding completed successfully!
```

**Verify:**
- [ ] No errors in output
- [ ] Admin user created
- [ ] Sample data created

### Step 3: Start Backend Server

**Terminal 1:**
```bash
cd server
npm start
```

**Expected Output:**
```
╔════════════════════════════════════════╗
║   AlumniConnect Backend Server         ║
╚════════════════════════════════════════╝

🚀 Server running on port 5001
📍 API Base URL: http://localhost:5001/api
🏥 Health Check: http://localhost:5001/health
✅ MongoDB Connected: localhost
📊 Database: alumniconnect
```

**Verify:**
- [ ] Server starts without errors
- [ ] MongoDB connection successful
- [ ] Port 5001 is available

**Test Backend:**
- [ ] Open http://localhost:5001/health in browser
- [ ] Should see: `{"status":"ok","mode":"production","database":"MongoDB"}`

### Step 4: Start Frontend

**Terminal 2:**
```bash
# From project root (NOT /server)
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

**Verify:**
- [ ] Frontend starts without errors
- [ ] Port 5173 is available
- [ ] No compilation errors

### Step 5: Verify Application

**Open Browser:**
- [ ] Navigate to http://localhost:5173
- [ ] App loads successfully
- [ ] No console errors

**Check Backend Connection:**
- [ ] Bottom-left corner shows green badge
- [ ] Badge says: **"Production - Express + MongoDB"**
- [ ] Not showing "Mock Mode"

**If showing "Mock Mode":**
1. Check `/.env` file has `VITE_BACKEND_MODE=production`
2. Restart frontend: `Ctrl+C` then `npm run dev`
3. Clear browser cache if needed

## Functional Testing

### Test 1: Admin Login
- [ ] Click "Admin Login"
- [ ] Enter username: `root`
- [ ] Enter password: `110022`
- [ ] Click "Login"
- [ ] Successfully logs in
- [ ] Admin Dashboard loads
- [ ] No console errors

### Test 2: Browse Alumni
- [ ] Click "Alumni" or "Browse Alumni"
- [ ] See 8 alumni profiles
- [ ] Profiles have names, companies, skills
- [ ] Can click on a profile
- [ ] Profile details load correctly

### Test 3: View Events
- [ ] Click "Events" tab
- [ ] See 4 events listed
- [ ] Events have dates, locations, descriptions
- [ ] Can view event details

### Test 4: Student Registration
- [ ] Click "Student Login"
- [ ] Click "Register Now"
- [ ] Fill in all fields:
  - Name: `Test Student`
  - Registration Number: `2025/TEST/001`
  - Program: `Bachelor of IT`
  - Year: `2025`
  - Category: `Student`
  - Gender: Select any
- [ ] Click "Register"
- [ ] Success message appears
- [ ] Registration number shown

### Test 5: Admin Approval
- [ ] Login as admin (if not already)
- [ ] See notification bell with badge "1"
- [ ] Click notification bell
- [ ] See pending registration
- [ ] Click "Approve"
- [ ] Enter email: `test@example.com`
- [ ] Click "Approve Registration"
- [ ] Success message with 5-minute wait time
- [ ] Notification badge updates

### Test 6: Student Login (After 5 Minutes)
- [ ] Wait 5 minutes (or test immediately to see delay message)
- [ ] Go to "Student Login"
- [ ] Enter Registration Number: `2025/TEST/001`
- [ ] Click "Login"
- [ ] If before 5 minutes: See wait message with countdown
- [ ] If after 5 minutes: Successfully logs in
- [ ] Student Dashboard loads

## Common Issues & Solutions

### Issue: MongoDB Connection Failed

**Symptoms:**
```
❌ MongoDB Connection Error: connect ECONNREFUSED
```

**Solutions:**
- [ ] Check MongoDB is running: `mongosh`
- [ ] Start MongoDB service
- [ ] Check `MONGODB_URI` in `/server/.env`
- [ ] For Atlas: Check connection string and IP whitelist

### Issue: Port Already in Use

**Symptoms:**
```
Error: listen EADDRINUSE: address already in use :::5001
```

**Solutions:**
```bash
# Find process using port
lsof -i :5001  # macOS/Linux

# Kill process
kill -9 <PID>

# Or change port in /server/.env
PORT=5002
```

### Issue: Backend Shows "Mock Mode"

**Symptoms:**
- Yellow badge saying "Mock Mode"
- No data from database

**Solutions:**
1. Check `/.env` file
2. Ensure `VITE_BACKEND_MODE=production`
3. Restart frontend
4. Clear browser cache
5. Check browser console for errors

### Issue: "Failed to fetch" Errors

**Symptoms:**
- Frontend can't connect to backend
- Console shows fetch errors

**Solutions:**
1. [ ] Verify backend is running on http://localhost:5001
2. [ ] Check http://localhost:5001/health
3. [ ] Verify `VITE_API_URL` in `/.env`
4. [ ] Check browser console for CORS errors
5. [ ] Add frontend URL to `CORS_ORIGINS` in `/server/.env`

### Issue: No Data Showing

**Symptoms:**
- Alumni directory is empty
- No events showing

**Solutions:**
```bash
cd server
npm run seed
```

### Issue: Environment Variables Not Loading

**Symptoms:**
- TypeError about undefined properties
- Variables not being read

**Solutions:**
1. [ ] Ensure `.env` files exist in correct locations
2. [ ] Restart both frontend and backend
3. [ ] Check file names (must be exactly `.env`)
4. [ ] Ensure variables start with `VITE_` for frontend

## Success Criteria

Application is working correctly when:

- ✅ Backend server running on port 5001
- ✅ Frontend running on port 5173
- ✅ MongoDB connected successfully
- ✅ Green "Production" badge visible
- ✅ Admin login works
- ✅ Alumni directory shows 8 profiles
- ✅ Events show 4 upcoming events
- ✅ Student registration works
- ✅ Admin notifications work
- ✅ 5-minute delay enforced
- ✅ No console errors

## Quick Reset

If something goes wrong, reset everything:

```bash
# 1. Stop all servers (Ctrl+C in both terminals)

# 2. Clear localStorage in browser
# In browser console:
localStorage.clear()

# 3. Reseed database
cd server
npm run seed

# 4. Restart backend
npm start

# 5. Restart frontend (in new terminal from root)
npm run dev
```

## Getting Help

1. **Check Documentation:**
   - [RUN_APPLICATION.md](./RUN_APPLICATION.md)
   - [BACKEND_SETUP.md](./BACKEND_SETUP.md)
   - [README.md](./README.md)

2. **Check Logs:**
   - Backend: Terminal 1 output
   - Frontend: Terminal 2 output
   - Browser: Developer Console (F12)

3. **Verify Configuration:**
   - `/.env` for frontend
   - `/server/.env` for backend
   - MongoDB connection string

4. **Common Commands:**
   ```bash
   # Check MongoDB
   mongosh
   
   # View logs
   # Check terminal outputs
   
   # Restart services
   # Ctrl+C then restart
   ```

## Next Steps

Once everything is working:

1. **Explore Features:**
   - Test all workflows
   - Try different user roles
   - Create events
   - Request mentorship

2. **Customize:**
   - Update branding
   - Modify colors
   - Add new features

3. **Deploy:**
   - Choose hosting platform
   - Set up production database
   - Configure environment variables
   - Deploy backend and frontend

---

**Ready to go? Follow this checklist step-by-step!** ✅

If you complete all steps successfully, you'll have a fully functional AlumniConnect application running with Express + MongoDB backend! 🎉
