# ⚡ Quick Commands Reference

## First Time Setup

```bash
# 1. Install MongoDB
brew install mongodb-community               # macOS
sudo apt-get install mongodb-community       # Ubuntu

# 2. Start MongoDB
brew services start mongodb-community        # macOS
sudo systemctl start mongod                  # Linux

# 3. Verify MongoDB
mongosh

# 4. Install dependencies
npm install                                  # Frontend
cd server && npm install                     # Backend

# 5. Seed database
cd server
npm run seed

# 6. Create .env files (if not exists)
# Copy from .env.example files
```

## Daily Development

### Start Everything (2 Terminals Required)

**Terminal 1 - Backend:**
```bash
cd server
npm start
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### URLs to Open
- Frontend: http://localhost:5173
- Backend Health: http://localhost:5001/health
- MongoDB: mongodb://localhost:27017

## Common Commands

### Backend Commands
```bash
cd server

# Start server
npm start

# Start with auto-reload (development)
npm run dev

# Reseed database
npm run seed

# Install dependencies
npm install
```

### Frontend Commands
```bash
# From project root

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install dependencies
npm install
```

### MongoDB Commands
```bash
# Start MongoDB
brew services start mongodb-community        # macOS
sudo systemctl start mongod                  # Linux

# Stop MongoDB
brew services stop mongodb-community         # macOS
sudo systemctl stop mongod                   # Linux

# Restart MongoDB
brew services restart mongodb-community      # macOS
sudo systemctl restart mongod                # Linux

# Connect to MongoDB Shell
mongosh

# View databases
mongosh
> show dbs

# Use alumniconnect database
> use alumniconnect

# View collections
> show collections

# View data
> db.admins.find()
> db.registrations.find()
> db.alumni.find()
> db.events.find()

# Clear a collection
> db.registrations.deleteMany({})

# Exit mongosh
> exit
```

## Testing Commands

### Test Backend
```bash
# Health check
curl http://localhost:5001/health

# Test admin login
curl -X POST http://localhost:5001/api/admin-login \
  -H "Content-Type: application/json" \
  -d '{"username":"root","password":"110022"}'

# Get alumni
curl http://localhost:5001/api/alumni

# Get events
curl http://localhost:5001/api/events
```

## Reset Everything

```bash
# 1. Stop all servers (Ctrl+C in both terminals)

# 2. Clear database and reseed
cd server
npm run seed

# 3. Clear browser localStorage
# In browser console (F12):
localStorage.clear()

# 4. Restart servers
# Terminal 1:
cd server && npm start

# Terminal 2:
npm run dev
```

## Switch Backend Modes

### Production Mode (Real Backend)
```bash
# Edit /.env
VITE_BACKEND_MODE=production

# Restart frontend
npm run dev
```

### Mock Mode (No Backend Needed)
```bash
# Edit /.env
VITE_BACKEND_MODE=mock

# Restart frontend
npm run dev
```

## Troubleshooting Commands

### Check if MongoDB is running
```bash
mongosh
# If connects = MongoDB is running
# If fails = MongoDB is not running
```

### Find process using port
```bash
# macOS/Linux
lsof -i :5001        # Backend port
lsof -i :5173        # Frontend port

# Windows
netstat -ano | findstr :5001
netstat -ano | findstr :5173
```

### Kill process
```bash
# macOS/Linux
kill -9 <PID>

# Windows
taskkill /PID <PID> /F
```

### View logs
```bash
# Backend logs
# Check Terminal 1 output

# Frontend logs  
# Check Terminal 2 output

# Browser console
# Press F12, go to Console tab

# MongoDB logs
# macOS
tail -f /usr/local/var/log/mongodb/mongo.log

# Linux
tail -f /var/log/mongodb/mongod.log
```

## Environment Files

### Frontend (/.env)
```env
VITE_API_URL=http://localhost:5001/api
VITE_MODE=production
VITE_BACKEND_MODE=production
```

### Backend (/server/.env)
```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/alumniconnect
JWT_SECRET=alumniconnect_super_secret_key_2025_change_in_production
ADMIN_USERNAME=root
ADMIN_PASSWORD=110022
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:5174
```

## Quick Test Workflow

```bash
# 1. Start MongoDB
brew services start mongodb-community

# 2. Terminal 1 - Start Backend
cd server
npm start

# 3. Terminal 2 - Start Frontend
npm run dev

# 4. Browser - Open app
# http://localhost:5173

# 5. Test admin login
# Username: root
# Password: 110022

# 6. Browse alumni
# Should see 8 profiles

# 7. Check backend badge
# Should show green "Production" badge
```

## Database Management

### View All Data
```bash
mongosh
use alumniconnect

# Count documents
db.admins.countDocuments()
db.registrations.countDocuments()
db.alumni.countDocuments()
db.events.countDocuments()

# View data (pretty printed)
db.alumni.find().pretty()
db.events.find().pretty()

# Find specific document
db.registrations.findOne({ registrationNumber: "2025/TEST/001" })

# Update document
db.alumni.updateOne(
  { email: "sarah.johnson@example.com" },
  { $set: { currentCompany: "Apple" } }
)
```

### Backup & Restore
```bash
# Backup
mongodump --db alumniconnect --out ./backup

# Restore
mongorestore --db alumniconnect ./backup/alumniconnect
```

## Git Commands (Optional)

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Add Express + MongoDB backend"

# Push to GitHub
git remote add origin <your-repo-url>
git push -u origin main
```

## Production Deployment

### Deploy Backend (Example: Render)
```bash
# 1. Push code to GitHub
# 2. Connect Render to GitHub
# 3. Set environment variables in Render dashboard
# 4. Deploy
```

### Deploy Frontend (Example: Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables
vercel env add VITE_API_URL
vercel env add VITE_BACKEND_MODE
```

## Keyboard Shortcuts

### Terminal
- `Ctrl + C` - Stop server
- `Ctrl + Z` - Pause process
- `Ctrl + L` - Clear terminal
- `Ctrl + A` - Go to start of line
- `Ctrl + E` - Go to end of line

### Browser
- `F12` - Open developer tools
- `Ctrl + Shift + R` - Hard refresh
- `Ctrl + Shift + C` - Inspect element

## Port Reference

| Service | Port | URL |
|---------|------|-----|
| Frontend | 5173 | http://localhost:5173 |
| Backend | 5001 | http://localhost:5001/api |
| MongoDB | 27017 | mongodb://localhost:27017 |

## Default Credentials

| Role | Username/Email | Password |
|------|----------------|----------|
| Admin | root | 110022 |
| Student | Register first | N/A - uses registration number |

## Useful Aliases (Optional)

Add to your `~/.bashrc` or `~/.zshrc`:

```bash
# AlumniConnect aliases
alias ac-backend='cd ~/path/to/alumniconnect/server && npm start'
alias ac-frontend='cd ~/path/to/alumniconnect && npm run dev'
alias ac-seed='cd ~/path/to/alumniconnect/server && npm run seed'
alias ac-mongo='mongosh'
alias ac-logs='tail -f /usr/local/var/log/mongodb/mongo.log'
```

Then use:
```bash
ac-backend    # Start backend
ac-frontend   # Start frontend
ac-seed       # Reseed database
ac-mongo      # Open MongoDB shell
```

## File Locations

| File | Location | Purpose |
|------|----------|---------|
| Frontend env | `/.env` | Frontend config |
| Backend env | `/server/.env` | Backend config |
| Backend server | `/server/server.js` | Main server file |
| API routes | `/server/routes/` | API endpoints |
| Database models | `/server/models/` | MongoDB schemas |
| Seed script | `/server/scripts/seed.js` | Sample data |

## Need Help?

| Issue | Check |
|-------|-------|
| Setup help | [BACKEND_SETUP.md](./BACKEND_SETUP.md) |
| Running app | [RUN_APPLICATION.md](./RUN_APPLICATION.md) |
| Step by step | [STARTUP_CHECKLIST.md](./STARTUP_CHECKLIST.md) |
| API reference | [backend-spec/API_SPECIFICATION.md](./backend-spec/API_SPECIFICATION.md) |
| Database schema | [backend-spec/DATABASE_SCHEMA.md](./backend-spec/DATABASE_SCHEMA.md) |

---

**Keep this file handy for quick reference!** 📌
