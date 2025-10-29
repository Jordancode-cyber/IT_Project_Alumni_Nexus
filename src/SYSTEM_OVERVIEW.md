# 🗺️ AlumniConnect System Overview

## System at a Glance

```
┌─────────────────────────────────────────────────────────┐
│                   ALUMNICONNECT                         │
│              Full Stack Application                     │
└─────────────────────────────────────────────────────────┘

        ┌────────────────────────────────┐
        │         Frontend               │
        │      (React + Vite)            │
        │   http://localhost:5173        │
        └────────────┬───────────────────┘
                     │
                     │ HTTP Requests
                     │ (REST API)
                     │
        ┌────────────▼───────────────────┐
        │         Backend                │
        │    (Express + Node.js)         │
        │   http://localhost:5001        │
        └────────────┬───────────────────┘
                     │
                     │ Mongoose ODM
                     │
        ┌────────────▼───────────────────┐
        │        Database                │
        │        (MongoDB)               │
        │   mongodb://localhost:27017    │
        └────────────────────────────────┘
```

## Components

### Frontend (Port 5173)
- **Technology:** React 18 + TypeScript + Vite
- **UI:** Tailwind CSS + shadcn/ui components
- **State:** React hooks + localStorage
- **Location:** Project root
- **Entry:** `/App.tsx`

### Backend (Port 5001)
- **Technology:** Express.js + Node.js
- **Authentication:** JWT + bcrypt
- **API:** RESTful endpoints
- **Location:** `/server` directory
- **Entry:** `/server/server.js`

### Database (Port 27017)
- **Technology:** MongoDB 4.4+
- **Schema:** 6 collections (admins, registrations, alumni, events, mentorship requests, sessions)
- **ORM:** Mongoose
- **Data:** Seeded with 8 alumni, 4 events, 1 admin

## File Structure

```
alumniconnect/
│
├── Frontend Files
│   ├── App.tsx                    # Main app
│   ├── components/                # React components
│   ├── utils/supabase/client.ts   # API client
│   ├── data/mockData.ts           # Mock data
│   ├── styles/globals.css         # Styles
│   └── .env                       # Frontend config ✨
│
├── Backend Files
│   └── server/
│       ├── server.js              # Main server
│       ├── config/database.js     # MongoDB connection
│       ├── models/                # MongoDB schemas
│       ├── routes/                # API endpoints
│       ├── middleware/auth.js     # JWT auth
│       ├── scripts/seed.js        # Database seed
│       └── .env                   # Backend config ✨
│
└── Documentation
    ├── START_HERE.md              # ⭐ Start here
    ├── README.md                  # Overview
    ├── TROUBLESHOOTING.md         # Fix issues
    ├── QUICK_FIX_SUMMARY.md       # Quick fixes
    ├── CHECK_SETUP.md             # Verification
    └── ... (many more docs)
```

## Data Flow

### User Login Flow
```
User enters credentials
    ↓
Frontend sends POST to /api/admin-login or /api/student-login
    ↓
Backend validates credentials
    ↓
Backend generates JWT token
    ↓
Frontend stores token in localStorage
    ↓
Frontend redirects to dashboard
    ↓
All subsequent requests include token in Authorization header
```

### Student Registration Flow
```
Student fills registration form
    ↓
Frontend sends POST to /api/register-student
    ↓
Backend validates and saves to registrations collection
    ↓
Admin receives notification
    ↓
Admin clicks "Approve" button
    ↓
Frontend sends POST to /api/admin/approve-registration
    ↓
Backend updates registration status to "approved"
    ↓
Backend sets approvedAt timestamp
    ↓
5 minutes later, student can login
```

### Data Retrieval Flow
```
User opens Alumni Directory
    ↓
Frontend sends GET to /api/alumni
    ↓
Backend queries MongoDB alumni collection
    ↓
Backend returns JSON array of alumni
    ↓
Frontend displays alumni cards
```

## Environment Configuration

### Two Modes Available

#### 1. Production Mode (Default)
```
Frontend .env:
VITE_BACKEND_MODE=production
VITE_API_URL=http://localhost:5001/api
```

**Uses:**
- Real Express + MongoDB backend
- Persistent data storage
- JWT authentication
- All CRUD operations

#### 2. Mock Mode
```
Frontend .env:
VITE_BACKEND_MODE=mock
```

**Uses:**
- No backend needed
- In-memory data storage
- localStorage authentication
- Pre-loaded sample data

## Ports Reference

| Service | Port | URL | Purpose |
|---------|------|-----|---------|
| Frontend | 5173 | http://localhost:5173 | React app |
| Backend | 5001 | http://localhost:5001/api | REST API |
| MongoDB | 27017 | mongodb://localhost:27017 | Database |

## Key Features

### Authentication
- Admin login (username/password)
- Student login (registration number)
- JWT token-based authentication
- 5-minute delay after approval

### Data Management
- Alumni profiles (CRUD)
- Events (CRUD)
- Registrations (Create, Read, Update status)
- Mentorship requests (Create, Read)
- Sessions (Create, Read)

### User Roles
- **Admin:** Approve registrations, manage users, create events
- **Student:** Browse alumni, request mentorship, schedule sessions
- **Alumni:** Same as student + mentor availability

## Technologies Used

### Frontend Stack
```
React 18.x
├── TypeScript 5.x
├── Vite 5.x
├── Tailwind CSS 4.x
├── shadcn/ui components
├── Lucide React icons
└── Date utilities
```

### Backend Stack
```
Node.js 18+
└── Express.js 4.18
    ├── Mongoose 8.0
    ├── bcryptjs 2.4
    ├── jsonwebtoken 9.0
    ├── cors 2.8
    ├── helmet 7.1
    └── morgan 1.10
```

### Database
```
MongoDB 4.4+
├── 6 Collections
├── Indexed fields
└── Schema validation
```

## Security Features

1. **Password Hashing:** bcrypt with salt rounds
2. **JWT Tokens:** Secure authentication
3. **CORS:** Configured allowed origins
4. **Helmet:** Security headers
5. **Input Validation:** Mongoose schemas
6. **Authorization:** Role-based access control

## Startup Sequence

### Correct Order
```
1. Start MongoDB
   └─> mongosh (verify connection)

2. Start Backend
   └─> cd server && npm start
   └─> Wait for "MongoDB Connected"

3. Start Frontend
   └─> npm run dev
   └─> Wait for "Local: http://localhost:5173"

4. Open Browser
   └─> http://localhost:5173
   └─> Check for green badge
```

### Common Mistakes
```
❌ Starting frontend before backend
❌ Starting backend before MongoDB
❌ Forgetting to seed database
❌ Not creating .env files
❌ Using wrong port numbers
```

## Health Checks

### Quick Status Check
```bash
# MongoDB
mongosh  # Should connect

# Backend
curl http://localhost:5001/health
# Returns: {"status":"ok","mode":"production","database":"MongoDB"}

# Frontend
curl http://localhost:5173
# Returns: HTML content
```

### Visual Indicators

**In Browser:**
- Bottom-left badge color
  - 🟢 Green "Production" = Backend connected
  - 🟡 Yellow "Mock Mode" = No backend

**In Console:**
- `🔧 Backend Configuration: { BACKEND_MODE: 'production', ... }`
- `🚀 API Request: http://localhost:5001/api/...`
- `✅ API Response data: {...}`

## Troubleshooting Quick Reference

| Symptom | Likely Cause | Quick Fix |
|---------|--------------|-----------|
| Failed to fetch | Backend not running | `cd server && npm start` |
| ECONNREFUSED | MongoDB not running | `brew services start mongodb-community` |
| Mock Mode showing | Wrong .env config | Set `VITE_BACKEND_MODE=production` |
| No alumni/events | Database not seeded | `cd server && npm run seed` |
| Port in use | Port conflict | Kill process or change port |
| Invalid token | Token expired | Clear localStorage and login again |

## Documentation Quick Links

- **Setup:** [START_HERE.md](./START_HERE.md)
- **Errors:** [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
- **Verify:** [CHECK_SETUP.md](./CHECK_SETUP.md)
- **Commands:** [QUICK_COMMANDS.md](./QUICK_COMMANDS.md)
- **All Docs:** [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)

## Sample Data

After running `npm run seed`:

### Admin User (1)
- Username: `root`
- Password: `110022`

### Alumni Profiles (8)
- Sarah Johnson - Software Engineer @ Google
- Michael Chen - Product Manager @ Microsoft
- Emily Rodriguez - Data Scientist @ Amazon
- David Kim - UX Designer @ Apple
- Jessica Taylor - Marketing Director @ Meta
- Ryan Martinez - Business Analyst @ Netflix
- Amanda Lewis - Full Stack Developer @ Spotify
- Christopher Brown - DevOps Engineer @ Tesla

### Events (4)
- Tech Networking Event 2024
- Career Development Workshop
- Alumni Tech Talk Series
- Annual Career Fair 2024

## API Endpoints

### Authentication
- `POST /api/admin-login`
- `POST /api/student-login`

### Registrations
- `POST /api/register-student`
- `GET /api/admin/registrations`
- `POST /api/admin/approve-registration`
- `POST /api/admin/reject-registration`

### Alumni & Events
- `GET /api/alumni`
- `GET /api/alumni/:id`
- `GET /api/events`

### Mentorship
- `POST /api/mentorship-requests`
- `POST /api/sessions`

Full API docs: [backend-spec/API_SPECIFICATION.md](./backend-spec/API_SPECIFICATION.md)

## Next Steps

### For New Users
1. Follow [START_HERE.md](./START_HERE.md)
2. Verify with [CHECK_SETUP.md](./CHECK_SETUP.md)
3. Test the features

### For Developers
1. Read [ARCHITECTURE.md](./ARCHITECTURE.md)
2. Check [backend-spec/API_SPECIFICATION.md](./backend-spec/API_SPECIFICATION.md)
3. Review code structure

### For Deployment
1. Read [BACKEND_SETUP.md](./BACKEND_SETUP.md)
2. Set up MongoDB Atlas
3. Deploy to cloud platform

---

**This overview gives you a high-level understanding of the entire system.** 🗺️

For detailed information, check the specific documentation files.
