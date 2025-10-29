# 🚀 START HERE - Quick Setup Guide

## First Time Setup (5 Minutes)

### Step 1: Install MongoDB (if not installed)

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Linux:**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

**Windows:**
- Download from https://www.mongodb.com/try/download/community
- Run installer
- MongoDB will start automatically

**Verify MongoDB is running:**
```bash
mongosh
# If it connects, you're good! Type 'exit' to quit
```

### Step 2: Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd ..  # Go back to project root
npm install
```

### Step 3: Configure Environment

The `.env` files have been created for you. Verify they exist:

**Check /.env (project root):**
```bash
cat .env
# Should show:
# VITE_BACKEND_MODE=production
# VITE_API_URL=http://localhost:5001/api
# VITE_MODE=production
```

**Check /server/.env:**
```bash
cat server/.env
# Should show MongoDB connection, JWT secret, etc.
```

If files don't exist, they will be created automatically when you start the servers.

### Step 4: Seed the Database

```bash
cd server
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

### Step 5: Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm start
```

**Wait for:**
```
🚀 Server running on port 5001
✅ MongoDB Connected: localhost
```

**Terminal 2 - Frontend:**
```bash
# From project root (not inside server/)
npm run dev
```

**Wait for:**
```
➜  Local:   http://localhost:5173/
```

### Step 6: Open and Test

1. **Open browser:** http://localhost:5173
2. **Check badge:** Bottom-left should show green "Production - Express + MongoDB"
3. **Test login:**
   - Click "Admin Login"
   - Username: `root`
   - Password: `110022`
4. **Browse alumni:** Should see 8 profiles
5. **Check events:** Should see 4 events

---

## ✅ Success Checklist

Your setup is complete when:

- [ ] MongoDB is running (`mongosh` connects)
- [ ] Backend is running on port 5001
- [ ] Frontend is running on port 5173
- [ ] Green "Production" badge shows in app
- [ ] Admin login works (root/110022)
- [ ] Alumni directory shows 8 profiles
- [ ] Events page shows 4 events
- [ ] No errors in browser console

---

## ❌ Troubleshooting

### Problem: "Failed to fetch" error

**Solution:**
```bash
# 1. Check MongoDB is running
mongosh  # Should connect

# 2. Make sure backend is running
cd server
npm start  # Should show "Server running on port 5001"

# 3. Make sure .env files exist
ls -la .env         # Check frontend
ls -la server/.env  # Check backend
```

### Problem: MongoDB not running

**Solution:**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Verify
mongosh  # Should connect
```

### Problem: Port already in use

**Solution:**
```bash
# Find and kill the process
lsof -i :5001  # Backend
lsof -i :5173  # Frontend

# Kill it
kill -9 <PID>

# Or change port in server/.env
```

### Problem: Shows "Mock Mode" instead of "Production"

**Solution:**
```bash
# 1. Check .env file
cat .env
# Should have: VITE_BACKEND_MODE=production

# 2. If wrong, edit .env:
echo "VITE_BACKEND_MODE=production" > .env
echo "VITE_API_URL=http://localhost:5001/api" >> .env

# 3. Restart frontend
# Press Ctrl+C in Terminal 2, then:
npm run dev
```

### Problem: No alumni or events showing

**Solution:**
```bash
# Reseed the database
cd server
npm run seed

# Restart backend
npm start
```

---

## 📚 Full Documentation

Once you have the app running, check out:

- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Detailed troubleshooting guide
- **[RUN_APPLICATION.md](./RUN_APPLICATION.md)** - Complete running instructions
- **[BACKEND_SETUP.md](./BACKEND_SETUP.md)** - Backend setup details
- **[README.md](./README.md)** - Full documentation

---

## 🎯 Quick Commands Reference

### Daily Use

**Start backend:**
```bash
cd server && npm start
```

**Start frontend:**
```bash
npm run dev
```

**Reseed database:**
```bash
cd server && npm run seed
```

### MongoDB Commands

**Start MongoDB:**
```bash
brew services start mongodb-community  # macOS
sudo systemctl start mongod           # Linux
```

**Connect to MongoDB:**
```bash
mongosh
use alumniconnect
db.alumni.find()    # View alumni
db.events.find()    # View events
```

**Reset everything:**
```bash
# Stop servers (Ctrl+C in both terminals)
cd server
npm run seed        # Reseed database
npm start           # Start backend
# In new terminal:
npm run dev         # Start frontend
```

---

## 🆘 Still Having Issues?

### Check logs:

1. **Backend logs:** Look at Terminal 1 output
2. **Frontend logs:** Look at Terminal 2 output
3. **Browser console:** Press F12, check Console tab
4. **MongoDB logs:**
   ```bash
   # macOS
   tail -f /usr/local/var/log/mongodb/mongo.log
   
   # Linux
   tail -f /var/log/mongodb/mongod.log
   ```

### Verify endpoints:

```bash
# Health check (should return JSON)
curl http://localhost:5001/health

# Get alumni (should return array)
curl http://localhost:5001/api/alumni

# Get events (should return array)
curl http://localhost:5001/api/events
```

### Full reset:

```bash
# 1. Stop everything (Ctrl+C in both terminals)

# 2. Clear browser
# In browser console (F12):
localStorage.clear()

# 3. Restart MongoDB
brew services restart mongodb-community  # macOS
sudo systemctl restart mongod           # Linux

# 4. Reinstall dependencies
cd server
rm -rf node_modules
npm install

cd ..
rm -rf node_modules
npm install

# 5. Reseed database
cd server
npm run seed

# 6. Start backend
npm start

# 7. Start frontend (new terminal)
npm run dev
```

---

## 🎉 Ready to Go!

Once everything is running:

1. **Explore the app** - Browse alumni, view events
2. **Test workflows** - Register students, approve registrations
3. **Customize** - Modify colors, add features
4. **Build** - Create something amazing!

**Need help?** Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for detailed solutions.

---

**Pro tip:** Keep both terminals visible side-by-side to monitor logs from both backend and frontend. This makes debugging much easier! 💡
