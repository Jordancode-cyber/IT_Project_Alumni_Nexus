# ✓ Setup Verification Guide

## Quick Health Check

Run these commands to verify your setup is correct:

### 1. Check MongoDB

```bash
mongosh
```

**Expected:** Should connect successfully
**If fails:** MongoDB not running. Start it:
```bash
brew services start mongodb-community  # macOS
sudo systemctl start mongod           # Linux
```

---

### 2. Check Environment Files

```bash
# Check frontend .env
cat .env

# Check backend .env
cat server/.env
```

**Expected:** Both files should exist and have proper values

**If missing, create them:**

**/.env:**
```env
VITE_BACKEND_MODE=production
VITE_API_URL=http://localhost:5001/api
VITE_MODE=production
```

**/server/.env:**
```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/alumniconnect
JWT_SECRET=alumniconnect_super_secret_key_2025_change_in_production
ADMIN_USERNAME=root
ADMIN_PASSWORD=110022
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:5174
```

---

### 3. Check Dependencies

```bash
# Check backend dependencies
cd server
ls node_modules

# Check frontend dependencies
cd ..
ls node_modules
```

**If node_modules missing:**
```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ..
npm install
```

---

### 4. Check Database Seed

```bash
mongosh
use alumniconnect
db.alumni.countDocuments()
db.events.countDocuments()
db.admins.countDocuments()
exit
```

**Expected:** 
- alumni: 8
- events: 4
- admins: 1

**If counts are 0:**
```bash
cd server
npm run seed
```

---

### 5. Check Backend Server

```bash
curl http://localhost:5001/health
```

**Expected:**
```json
{"status":"ok","timestamp":"...","mode":"production","database":"MongoDB"}
```

**If fails:** Backend not running
```bash
cd server
npm start
```

---

### 6. Check Backend API

```bash
# Test alumni endpoint
curl http://localhost:5001/api/alumni

# Test events endpoint
curl http://localhost:5001/api/events
```

**Expected:** JSON response with arrays of data

**If fails:** Check backend is running and database is seeded

---

### 7. Check Frontend

```bash
# Should be running on port 5173
curl http://localhost:5173
```

**Expected:** HTML response (the app)

**If fails:** Frontend not running
```bash
npm run dev
```

---

### 8. Check Browser Console

1. Open http://localhost:5173
2. Press F12 to open DevTools
3. Go to Console tab

**Look for:**
```
🔧 Backend Configuration: { BACKEND_MODE: 'production', API_URL: 'http://localhost:5001/api' }
```

**Should NOT see:**
- Red error messages
- CORS errors
- "Failed to fetch" errors

---

### 9. Check Visual Indicator

**Bottom-left corner of the app should show:**

✅ **Green badge:** "Production - Express + MongoDB"

❌ **Yellow badge:** "Mock Mode" (wrong - check .env)

---

### 10. Full Functional Test

1. **Admin Login:**
   - Click "Admin Login"
   - Username: `root`
   - Password: `110022`
   - Should login successfully

2. **Browse Alumni:**
   - Click "Alumni" tab
   - Should see 8 profiles

3. **View Events:**
   - Click "Events" tab
   - Should see 4 events

4. **Register Student:**
   - Go to "Student Login" → "Register Now"
   - Fill form and submit
   - Should see success message

5. **Admin Approval:**
   - As admin, click notification bell
   - Should see new registration
   - Click "Approve"
   - Should see success message

---

## Verification Checklist

Complete this checklist to ensure everything is working:

### Infrastructure
- [ ] Node.js v16+ installed (`node --version`)
- [ ] npm v8+ installed (`npm --version`)
- [ ] MongoDB installed and running (`mongosh`)
- [ ] Git installed (optional) (`git --version`)

### Files
- [ ] `/.env` exists and is configured
- [ ] `/server/.env` exists and is configured
- [ ] `/server/node_modules` exists
- [ ] `/node_modules` exists

### Database
- [ ] MongoDB is running (mongosh connects)
- [ ] Database is seeded (8 alumni, 4 events)
- [ ] Admin user exists (root/110022)

### Backend
- [ ] Backend server is running (Terminal 1)
- [ ] Port 5001 is open
- [ ] Health check works (`curl http://localhost:5001/health`)
- [ ] API endpoints respond (`curl http://localhost:5001/api/alumni`)
- [ ] MongoDB connection successful (check terminal logs)

### Frontend
- [ ] Frontend server is running (Terminal 2)
- [ ] Port 5173 is open
- [ ] App loads in browser (http://localhost:5173)
- [ ] Green "Production" badge visible
- [ ] No console errors in browser
- [ ] Backend configuration shows production mode

### Functionality
- [ ] Admin login works (root/110022)
- [ ] Alumni directory shows 8 profiles
- [ ] Events page shows 4 events
- [ ] Student registration works
- [ ] Admin can approve registrations
- [ ] API requests succeed (check Network tab)

---

## Quick Test Script

Run this to test everything at once:

```bash
# Test MongoDB
echo "Testing MongoDB..."
mongosh --eval "db.version()" --quiet && echo "✅ MongoDB OK" || echo "❌ MongoDB FAILED"

# Test backend health
echo "Testing backend..."
curl -s http://localhost:5001/health > /dev/null && echo "✅ Backend OK" || echo "❌ Backend FAILED"

# Test frontend
echo "Testing frontend..."
curl -s http://localhost:5173 > /dev/null && echo "✅ Frontend OK" || echo "❌ Frontend FAILED"

# Test API
echo "Testing API..."
curl -s http://localhost:5001/api/alumni > /dev/null && echo "✅ API OK" || echo "❌ API FAILED"

# Check database data
echo "Checking database..."
mongosh alumniconnect --eval "print('Alumni:', db.alumni.countDocuments(), 'Events:', db.events.countDocuments())" --quiet
```

---

## Common Issues

### Issue: MongoDB not running
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongod           # Linux
```

### Issue: Backend not responding
```bash
# Check if process is running
lsof -i :5001

# Start backend
cd server
npm start
```

### Issue: Frontend not loading
```bash
# Check if process is running
lsof -i :5173

# Start frontend
npm run dev
```

### Issue: Wrong mode showing
```bash
# Check .env file
cat .env

# Should show VITE_BACKEND_MODE=production
# If not, fix it:
echo "VITE_BACKEND_MODE=production" > .env
echo "VITE_API_URL=http://localhost:5001/api" >> .env
echo "VITE_MODE=production" >> .env

# Restart frontend
npm run dev
```

---

## All Clear? 🎉

If all checks pass, you're ready to use the application!

**Next steps:**
1. Explore the features
2. Test the workflows
3. Customize the design
4. Build something awesome!

**Need help?** See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
