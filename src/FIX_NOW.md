# 🚨 QUICK FIX - "Failed to fetch" Error

## The Problem

```
❌ Failed to fetch
❌ Unable to connect to server
```

## The Reason

**Your backend server is not running!**

## The Fix (Copy & Paste These Commands)

### Terminal 1 (Backend) - Copy all these lines:

```bash
cd server
npm install
npm run seed
npm start
```

**Expected output:** `🚀 Server running on port 5001`

**⚠️ KEEP THIS TERMINAL OPEN AND RUNNING!**

---

### Terminal 2 (Frontend) - Open a NEW terminal, copy these lines:

```bash
npm install
npm run dev
```

**Expected output:** `➜  Local:   http://localhost:5173/`

---

### Open Browser

Go to: http://localhost:5173

**✅ You should see:**
- Green badge: "Production - Express + MongoDB" (bottom-left)
- 8 alumni profiles in Alumni tab
- 4 events in Events tab
- Admin login works (root/110022)

**❌ If you still see errors:**
1. Make sure MongoDB is running: `mongosh` (should connect)
2. If not, start it: `brew services start mongodb-community` (macOS) or `sudo systemctl start mongod` (Linux)
3. Then go back to Terminal 1 and run `npm start` again

---

## That's It!

You need **2 terminals running**:
- Terminal 1: Backend server (shows "Server running on port 5001")
- Terminal 2: Frontend server (shows "Local: http://localhost:5173")

**Never close these terminals while using the app!**

---

## For Detailed Help

- [EXACT_STEPS.md](./EXACT_STEPS.md) - Step-by-step instructions
- [START_SERVER.md](./START_SERVER.md) - Server startup guide
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - All issues and solutions
