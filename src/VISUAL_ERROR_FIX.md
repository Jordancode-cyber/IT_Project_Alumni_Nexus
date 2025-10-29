# 🎨 Visual Guide: Why "Failed to fetch" Happens

## What's Happening Right Now ❌

```
┌─────────────────────────┐
│   Your Browser          │
│   http://localhost:5173 │
└───────────┬─────────────┘
            │
            │ Trying to connect...
            │
            ▼
        (Nothing here!)
   ❌ Backend not running ❌
```

**Result:** `TypeError: Failed to fetch`

---

## What Should Happen ✅

```
┌─────────────────────────┐
│   Your Browser          │
│   http://localhost:5173 │
│   (Frontend Running)    │
└───────────┬─────────────┘
            │
            │ GET /api/alumni
            │ GET /api/events
            │
            ▼
┌─────────────────────────┐
│   Backend Server        │
│   http://localhost:5001 │
│   ✅ RUNNING            │
└───────────┬─────────────┘
            │
            │ Query data
            │
            ▼
┌─────────────────────────┐
│   MongoDB Database      │
│   localhost:27017       │
│   ✅ RUNNING            │
└─────────────────────────┘
```

**Result:** ✅ Everything works!

---

## Current State vs Required State

### ❌ Current (Not Working)

| Component | Status | What You See |
|-----------|--------|--------------|
| MongoDB | ❓ Unknown | - |
| Backend | ❌ NOT RUNNING | No terminal showing "Server running" |
| Frontend | ✅ Running | Yellow "Mock Mode" badge |
| Browser | ❌ Errors | "Failed to fetch" in console |

### ✅ Required (Working)

| Component | Status | What You See |
|-----------|--------|--------------|
| MongoDB | ✅ Running | `mongosh` connects |
| Backend | ✅ Running | Terminal 1: "🚀 Server running on port 5001" |
| Frontend | ✅ Running | Terminal 2: "➜ Local: http://localhost:5173/" |
| Browser | ✅ Working | Green "Production" badge, 8 alumni, 4 events |

---

## Step-by-Step Visual Guide

### Step 1: Start MongoDB 🍃

```
Before:
┌─────────────┐
│  MongoDB    │
│  ⚫ Stopped │
└─────────────┘

Command: brew services start mongodb-community

After:
┌─────────────┐
│  MongoDB    │
│  🟢 Running │
└─────────────┘
```

**Verify:** `mongosh` should connect

---

### Step 2: Start Backend 🖥️

```
Before:
┌─────────────┐
│  Backend    │
│  ⚫ Stopped │
└─────────────┘

Commands:
cd server
npm install
npm run seed
npm start

After:
┌──────────────────────────────┐
│  Backend Server (Terminal 1) │
│  🟢 Running on port 5001     │
│                              │
│  🚀 Server running           │
│  ✅ MongoDB Connected        │
└──────────────────────────────┘
```

**⚠️ Keep this terminal open!**

---

### Step 3: Start Frontend 💻

```
Before:
┌─────────────┐
│  Frontend   │
│  ⚫ Stopped │
└─────────────┘

Commands:
npm install
npm run dev

After:
┌──────────────────────────────┐
│  Frontend Server (Terminal 2)│
│  🟢 Running on port 5173     │
│                              │
│  ➜ Local: http://...         │
└──────────────────────────────┘
```

**⚠️ Keep this terminal open too!**

---

### Step 4: Check Browser 🌐

```
Before:
┌─────────────────────────┐
│  Browser                │
│                         │
│  🟡 Mock Mode           │
│  ❌ Failed to fetch     │
│  ❌ No data showing     │
└─────────────────────────┘

After:
┌─────────────────────────┐
│  Browser                │
│                         │
│  🟢 Production Mode     │
│  ✅ 8 Alumni profiles   │
│  ✅ 4 Events            │
│  ✅ Login works         │
└─────────────────────────┘
```

---

## Terminal Windows Layout

### You Need 2 Terminals Running:

```
┌─────────────────────────────────────────────────────┐
│  Terminal 1: Backend                                │
│  ────────────────────────────────────────────────   │
│  $ cd server                                        │
│  $ npm start                                        │
│                                                     │
│  ╔════════════════════════════════════════╗        │
│  ║   AlumniConnect Backend Server         ║        │
│  ╚════════════════════════════════════════╝        │
│                                                     │
│  🚀 Server running on port 5001                    │
│  ✅ MongoDB Connected: localhost                   │
│                                                     │
│  ⚠️  DO NOT CLOSE THIS!                            │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│  Terminal 2: Frontend                               │
│  ────────────────────────────────────────────────   │
│  $ npm run dev                                      │
│                                                     │
│  VITE v5.x.x  ready in XXX ms                      │
│                                                     │
│  ➜  Local:   http://localhost:5173/               │
│  ➜  Network: use --host to expose                 │
│                                                     │
│  ⚠️  DO NOT CLOSE THIS!                            │
└─────────────────────────────────────────────────────┘
```

---

## Error States Explained

### 1. "Failed to fetch" ❌

```
You:  "Show me alumni"
      ↓
Frontend: "Let me ask the backend..."
      ↓
Backend: ⚫ Not running
      ↓
Result: ❌ Failed to fetch
```

**Fix:** Start backend with `cd server && npm start`

---

### 2. "MongoDB connection failed" ❌

```
Backend: "Starting up..."
      ↓
Backend: "Connecting to MongoDB..."
      ↓
MongoDB: ⚫ Not running
      ↓
Result: ❌ MongoNetworkError
```

**Fix:** Start MongoDB with `brew services start mongodb-community`

---

### 3. "Mock Mode" (Yellow Badge) ⚠️

```
Frontend: "Loading config..."
      ↓
.env file: VITE_BACKEND_MODE=mock
      ↓
Frontend: "Using mock data"
      ↓
Result: 🟡 Yellow "Mock Mode" badge
```

**Fix:** Edit `.env` and set `VITE_BACKEND_MODE=production`, then restart frontend

---

## Success Indicators

### ✅ Everything is Working When You See:

#### Terminal 1 (Backend)
```
🚀 Server running on port 5001
✅ MongoDB Connected: localhost

GET /api/alumni 200
GET /api/events 200
POST /api/admin-login 200
```

#### Terminal 2 (Frontend)
```
➜  Local:   http://localhost:5173/

No errors
```

#### Browser
- **Badge:** 🟢 Green "Production - Express + MongoDB"
- **Console:** No red errors, no "Failed to fetch"
- **Alumni Tab:** 8 profiles showing
- **Events Tab:** 4 events showing
- **Login:** Works with root/110022

---

## Quick Reference Card

```
╔══════════════════════════════════════════════════╗
║  ALUMNICONNECT - QUICK START REFERENCE           ║
╠══════════════════════════════════════════════════╣
║                                                  ║
║  1. Start MongoDB:                               ║
║     brew services start mongodb-community        ║
║     (macOS)                                      ║
║                                                  ║
║  2. Terminal 1 - Backend:                        ║
║     cd server                                    ║
║     npm install                                  ║
║     npm run seed                                 ║
║     npm start  ← KEEP RUNNING                    ║
║                                                  ║
║  3. Terminal 2 - Frontend:                       ║
║     npm install                                  ║
║     npm run dev  ← KEEP RUNNING                  ║
║                                                  ║
║  4. Open browser:                                ║
║     http://localhost:5173                        ║
║                                                  ║
║  5. Look for:                                    ║
║     🟢 Green "Production" badge                  ║
║     ✅ 8 alumni profiles                         ║
║     ✅ 4 events                                  ║
║                                                  ║
║  Admin login: root / 110022                      ║
║                                                  ║
╚══════════════════════════════════════════════════╝
```

---

## Troubleshooting Flowchart

```
Getting "Failed to fetch"?
        │
        ▼
Is MongoDB running? ─── NO ──→ brew services start mongodb-community
        │                              │
       YES                             │
        │                              │
        ▼ ◄────────────────────────────┘
Is backend running? ─── NO ──→ cd server && npm start
        │                              │
       YES                             │
        │                              │
        ▼ ◄────────────────────────────┘
Is frontend running? ── NO ──→ npm run dev
        │                              │
       YES                             │
        │                              │
        ▼ ◄────────────────────────────┘
Check .env file ────────────→ VITE_BACKEND_MODE=production
        │
        ▼
Should work! 🎉
        │
        ▼
Still broken? ──────────────→ See TROUBLESHOOTING.md
```

---

## Summary

**The Problem:** Backend server is not running

**The Solution:** Start the backend server

**The Commands:**
```bash
# Terminal 1
cd server && npm start

# Terminal 2  
npm run dev
```

**The Result:** Green badge, no errors, everything works! ✅

---

**For detailed instructions:** [EXACT_STEPS.md](./EXACT_STEPS.md)

**For quick fix:** [FIX_NOW.md](./FIX_NOW.md)

**For troubleshooting:** [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
