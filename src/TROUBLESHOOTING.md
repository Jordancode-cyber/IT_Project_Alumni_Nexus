# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### 1. "Failed to fetch" Error

**Symptoms:**
- ❌ Error: "TypeError: Failed to fetch"
- ❌ "Unable to connect to server"
- ❌ API requests failing

**Possible Causes & Solutions:**

#### A. Backend Server Not Running

**Check:**
```bash
# Try accessing the health endpoint
curl http://localhost:5001/health
```

**Solution:**
```bash
# Terminal 1 - Start the backend
cd server
npm start

# You should see:
# 🚀 Server running on port 5001
# ✅ MongoDB Connected
```

#### B. MongoDB Not Running

**Check:**
```bash
# Try connecting to MongoDB
mongosh
```

**Solution:**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows - MongoDB should run as a service
```

#### C. Missing Environment Files

**Check:**
- File `/.env` exists at project root
- File `/server/.env` exists in server directory

**Solution - Create /.env:**
```env
VITE_BACKEND_MODE=production
VITE_API_URL=http://localhost:5001/api
VITE_MODE=production
```

**Solution - Create /server/.env:**
```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/alumniconnect
JWT_SECRET=alumniconnect_super_secret_key_2025_change_in_production
ADMIN_USERNAME=root
ADMIN_PASSWORD=110022
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:5174
```

#### D. Wrong API URL

**Check browser console:**
```
🚀 API Request: http://localhost:5001/api/...
```

**If you see a different URL, update /.env:**
```env
VITE_API_URL=http://localhost:5001/api
```

**Then restart frontend:**
```bash
# Ctrl+C to stop
npm run dev
```

#### E. CORS Issues

**Symptoms in browser console:**
```
Access to fetch at 'http://localhost:5001/api/...' from origin 'http://localhost:5173' 
has been blocked by CORS policy
```

**Solution:**
Check `/server/.env` has your frontend URL:
```env
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:5174
```

Then restart backend:
```bash
cd server
# Ctrl+C to stop
npm start
```

#### F. Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5001
```

**Solution - Find and kill process:**
```bash
# macOS/Linux
lsof -i :5001
kill -9 <PID>

# Windows
netstat -ano | findstr :5001
taskkill /PID <PID> /F

# Or change port in /server/.env
PORT=5002
```

### 2. Environment Variables Not Loading

**Symptoms:**
- TypeError: Cannot read properties of undefined
- Backend mode showing as undefined
- API URL is undefined

**Solution:**

1. **Ensure .env files exist:**
   - `/.env` (frontend)
   - `/server/.env` (backend)

2. **Check .env file format:**
   - No spaces around `=`
   - No quotes needed for values
   - File must be named exactly `.env` (not `.env.txt`)

3. **Restart both servers:**
   ```bash
   # Stop both with Ctrl+C
   
   # Terminal 1
   cd server
   npm start
   
   # Terminal 2  
   npm run dev
   ```

4. **Clear browser cache:**
   - Press `Ctrl + Shift + Delete`
   - Clear cached images and files
   - Or hard refresh: `Ctrl + Shift + R`

### 3. MongoDB Connection Failed

**Error:**
```
MongoNetworkError: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**

#### A. MongoDB Not Running
```bash
# Check status
mongosh

# Start MongoDB
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
sudo systemctl enable mongod

# Check logs if it fails
tail -f /usr/local/var/log/mongodb/mongo.log  # macOS
tail -f /var/log/mongodb/mongod.log           # Linux
```

#### B. MongoDB Not Installed
```bash
# macOS
brew tap mongodb/brew
brew install mongodb-community

# Ubuntu/Debian
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
```

#### C. Wrong Connection String
**Check `/server/.env`:**
```env
# For local MongoDB
MONGODB_URI=mongodb://localhost:27017/alumniconnect

# For MongoDB Atlas (cloud)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/alumniconnect
```

### 4. Database Not Seeded

**Symptoms:**
- Alumni directory is empty
- No events showing
- Can't login as admin

**Solution:**
```bash
cd server
npm run seed

# You should see:
# ✅ Admin user created
# ✅ Created 8 alumni profiles
# ✅ Created 4 events
```

### 5. JWT Token Issues

**Symptoms:**
- "Invalid token" errors
- "Token expired" messages
- Login works but subsequent requests fail

**Solutions:**

#### A. Clear localStorage
```javascript
// In browser console (F12)
localStorage.clear()
location.reload()
```

#### B. Check JWT_SECRET
Ensure `/server/.env` has:
```env
JWT_SECRET=alumniconnect_super_secret_key_2025_change_in_production
```

#### C. Login Again
- Old tokens become invalid when server restarts
- Just login again to get a new token

### 6. Mock Mode Instead of Production

**Symptoms:**
- Yellow badge saying "Mock Mode"
- No real backend connection
- Data not persisting

**Solution:**

1. **Check /.env:**
   ```env
   VITE_BACKEND_MODE=production  # NOT 'mock'
   ```

2. **Restart frontend:**
   ```bash
   # Ctrl+C to stop
   npm run dev
   ```

3. **Check browser console:**
   ```
   🔧 Backend Configuration: { BACKEND_MODE: 'production', API_URL: 'http://localhost:5001/api' }
   ```

### 7. Backend Running But Not Responding

**Check:**

1. **Server logs in Terminal 1:**
   - Look for error messages
   - Check if routes are loaded
   - Verify MongoDB connection

2. **Test health endpoint:**
   ```bash
   curl http://localhost:5001/health
   
   # Should return:
   # {"status":"ok","mode":"production","database":"MongoDB"}
   ```

3. **Test API endpoints:**
   ```bash
   # Test alumni endpoint
   curl http://localhost:5001/api/alumni
   
   # Should return JSON with alumni array
   ```

### 8. Dependencies Issues

**Error:**
```
Cannot find module 'express'
```

**Solution:**
```bash
# Backend dependencies
cd server
rm -rf node_modules package-lock.json
npm install

# Frontend dependencies
cd ..
rm -rf node_modules package-lock.json
npm install
```

### 9. Wrong Node Version

**Error:**
```
error: engine "node" is incompatible
```

**Solution:**
```bash
# Check Node version
node --version

# Should be v16 or higher
# If not, upgrade Node.js
```

### 10. Port Conflicts

**Frontend Port 5173 in use:**
```bash
# Vite will usually auto-increment to 5174
# Or kill the process:
lsof -i :5173
kill -9 <PID>
```

**Backend Port 5001 in use:**
```bash
# Kill the process:
lsof -i :5001
kill -9 <PID>

# Or change port in /server/.env:
PORT=5002
```

## Diagnostic Checklist

Run through this checklist when troubleshooting:

- [ ] MongoDB is installed and running (`mongosh` connects)
- [ ] Backend dependencies installed (`cd server && npm install`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] `/server/.env` file exists and is configured
- [ ] `/.env` file exists and is configured
- [ ] Backend server is running (`cd server && npm start`)
- [ ] Backend health check works (`curl http://localhost:5001/health`)
- [ ] Database is seeded (`cd server && npm run seed`)
- [ ] Frontend is running (`npm run dev`)
- [ ] Browser shows green "Production" badge (not yellow "Mock Mode")
- [ ] No CORS errors in browser console
- [ ] Backend logs show successful requests

## Quick Reset Procedure

If everything is broken, do a full reset:

```bash
# 1. Stop all servers (Ctrl+C in all terminals)

# 2. Clear browser data
# In browser console (F12):
localStorage.clear()

# 3. Restart MongoDB
brew services restart mongodb-community  # macOS
sudo systemctl restart mongod           # Linux

# 4. Reseed database
cd server
npm run seed

# 5. Restart backend
npm start

# 6. Restart frontend (new terminal from project root)
npm run dev

# 7. Hard refresh browser
# Ctrl + Shift + R
```

## Getting Detailed Logs

### Backend Logs
Already visible in Terminal 1 where you ran `npm start`

### Frontend Logs
Open browser console (F12), check for:
- `🔧 Backend Configuration` message
- `🚀 API Request` messages
- Any red error messages

### MongoDB Logs
```bash
# macOS
tail -f /usr/local/var/log/mongodb/mongo.log

# Linux
tail -f /var/log/mongodb/mongod.log

# Or in mongosh:
mongosh
use admin
db.adminCommand({ getLog: "global" })
```

### Network Logs
In browser:
1. Open DevTools (F12)
2. Go to Network tab
3. Try the action that's failing
4. Look for failed requests (red)
5. Click on them to see details

## Environment-Specific Issues

### Using MongoDB Atlas (Cloud)

If using MongoDB Atlas instead of local MongoDB:

1. **Get connection string from Atlas:**
   - Login to MongoDB Atlas
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string

2. **Update /server/.env:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/alumniconnect?retryWrites=true&w=majority
   ```

3. **Whitelist your IP:**
   - In Atlas, go to "Network Access"
   - Click "Add IP Address"
   - Add your current IP or use `0.0.0.0/0` (for development only)

4. **Create database user:**
   - In Atlas, go to "Database Access"
   - Create a user with read/write permissions
   - Use those credentials in the connection string

### Using Different Ports

If you need to use different ports:

1. **Change backend port in /server/.env:**
   ```env
   PORT=3000  # Or any available port
   ```

2. **Update frontend to match in /.env:**
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

3. **Restart both servers**

## Still Having Issues?

### Check Documentation
- [BACKEND_SETUP.md](./BACKEND_SETUP.md)
- [RUN_APPLICATION.md](./RUN_APPLICATION.md)
- [STARTUP_CHECKLIST.md](./STARTUP_CHECKLIST.md)

### Debug Steps
1. Check all terminal outputs for errors
2. Check browser console for errors
3. Try accessing http://localhost:5001/health
4. Verify MongoDB is running: `mongosh`
5. Check environment files exist and are correct
6. Try the Quick Reset Procedure above

### Common Error Messages

| Error | Likely Cause | Solution |
|-------|--------------|----------|
| Failed to fetch | Backend not running | Start backend: `cd server && npm start` |
| ECONNREFUSED | MongoDB not running | Start MongoDB: `brew services start mongodb-community` |
| Port already in use | Port conflict | Kill process or change port |
| Cannot find module | Dependencies not installed | Run `npm install` |
| Invalid token | Token expired or invalid | Clear localStorage and login again |
| CORS error | CORS not configured | Check CORS_ORIGINS in /server/.env |
| 404 Not Found | Wrong API URL | Check VITE_API_URL in /.env |

## Testing Your Setup

Once everything is running, test each component:

### 1. Test MongoDB
```bash
mongosh
use alumniconnect
db.alumni.countDocuments()  # Should return 8
db.events.countDocuments()   # Should return 4
```

### 2. Test Backend
```bash
# Health check
curl http://localhost:5001/health

# Get alumni
curl http://localhost:5001/api/alumni

# Admin login
curl -X POST http://localhost:5001/api/admin-login \
  -H "Content-Type: application/json" \
  -d '{"username":"root","password":"110022"}'
```

### 3. Test Frontend
- Open http://localhost:5173
- Check bottom-left for green "Production" badge
- Open browser console (F12)
- Look for "🔧 Backend Configuration" message

### 4. Test Full Flow
1. Login as admin (root/110022)
2. Browse alumni directory (should show 8 profiles)
3. Check events (should show 4 events)
4. Register a new student
5. Approve the registration as admin
6. Wait 5 minutes and login as the student

If all these work, your setup is complete! 🎉
