# 🏗️ AlumniConnect Architecture

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         ALUMNICONNECT                            │
│                    Full Stack Architecture                       │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND LAYER                            │
│                     (React + TypeScript)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   Admin UI   │  │  Student UI  │  │  Alumni UI   │         │
│  ├──────────────┤  ├──────────────┤  ├──────────────┤         │
│  │ • Dashboard  │  │ • Dashboard  │  │ • Profile    │         │
│  │ • Approvals  │  │ • Directory  │  │ • Requests   │         │
│  │ • Events     │  │ • Requests   │  │ • Sessions   │         │
│  │ • Users      │  │ • Sessions   │  │ • Events     │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              Shared Components                          │    │
│  │  • AuthSelector  • AlumniDirectory  • Calendar          │    │
│  │  • EventsList    • Notifications    • Forms             │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              State Management                           │    │
│  │  • useAuth Hook  • localStorage  • React State          │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ HTTP/HTTPS Requests
                           │ (REST API Calls)
                           │
┌──────────────────────────▼──────────────────────────────────────┐
│                      API CLIENT LAYER                            │
│                  (utils/supabase/client.ts)                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────┐              ┌────────────────┐            │
│  │  MOCK MODE     │              │ PRODUCTION MODE│            │
│  ├────────────────┤              ├────────────────┤            │
│  │ • localStorage │              │ • HTTP Fetch   │            │
│  │ • Mock Data    │              │ • JWT Tokens   │            │
│  │ • No Backend   │              │ • Real Backend │            │
│  └────────────────┘              └────────┬───────┘            │
│                                            │                     │
└────────────────────────────────────────────┼─────────────────────┘
                                             │
                                             │ REST API
                                             │ (JSON)
                                             │
┌────────────────────────────────────────────▼─────────────────────┐
│                       BACKEND LAYER                              │
│                  (Express.js + Node.js)                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                  API Routes Layer                        │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │                                                          │   │
│  │  /api/auth/*            /api/registrations/*            │   │
│  │  ├─ admin-login         ├─ register-student             │   │
│  │  └─ student-login       ├─ admin/registrations          │   │
│  │                         ├─ admin/approve-registration   │   │
│  │                         └─ admin/reject-registration    │   │
│  │                                                          │   │
│  │  /api/alumni/*          /api/events/*                   │   │
│  │  ├─ GET /alumni         ├─ GET /events                  │   │
│  │  └─ GET /alumni/:id     ├─ POST /admin/events           │   │
│  │                         ├─ PUT /admin/events/:id        │   │
│  │                         └─ DELETE /admin/events/:id     │   │
│  │                                                          │   │
│  │  /api/mentorship/*                                       │   │
│  │  ├─ POST /mentorship-requests                           │   │
│  │  ├─ GET /my-mentorship-requests                         │   │
│  │  ├─ POST /sessions                                      │   │
│  │  └─ GET /my-sessions                                    │   │
│  │                                                          │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                  Middleware Layer                        │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │  • JWT Authentication (authenticateAdmin)                │   │
│  │  • JWT Authentication (authenticateStudent)              │   │
│  │  • CORS Configuration                                    │   │
│  │  • Helmet (Security Headers)                             │   │
│  │  • Morgan (Request Logging)                              │   │
│  │  • Error Handling                                        │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │               Business Logic Layer                       │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │  • Password Hashing (bcrypt)                             │   │
│  │  • Token Generation (JWT)                                │   │
│  │  • 5-Minute Delay Validation                             │   │
│  │  • Data Validation                                       │   │
│  │  • Alumni Profile Creation                               │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ Mongoose ODM
                           │
┌──────────────────────────▼──────────────────────────────────────┐
│                     DATABASE LAYER                               │
│                  (MongoDB + Mongoose)                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐      │
│  │    admins     │  │ registrations │  │    alumni     │      │
│  ├───────────────┤  ├───────────────┤  ├───────────────┤      │
│  │ • username    │  │ • name        │  │ • name        │      │
│  │ • password    │  │ • regNumber   │  │ • email       │      │
│  │ • name        │  │ • program     │  │ • program     │      │
│  │ • createdAt   │  │ • status      │  │ • company     │      │
│  │               │  │ • approvedAt  │  │ • skills      │      │
│  └───────────────┘  └───────────────┘  └───────────────┘      │
│                                                                  │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐      │
│  │    events     │  │ mentorship    │  │   sessions    │      │
│  ├───────────────┤  │   requests    │  ├───────────────┤      │
│  │ • title       │  ├───────────────┤  │ • date        │      │
│  │ • date        │  │ • studentName │  │ • time        │      │
│  │ • location    │  │ • mentorId    │  │ • topic       │      │
│  │ • category    │  │ • message     │  │ • status      │      │
│  │ • status      │  │ • status      │  │ • meetingLink │      │
│  └───────────────┘  └───────────────┘  └───────────────┘      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagrams

### 1. Student Registration Flow

```
┌─────────────┐
│   Student   │
└──────┬──────┘
       │ 1. Submit Registration Form
       │    (name, regNumber, program, etc.)
       ▼
┌─────────────────────────┐
│   Registration Form     │
│   (React Component)     │
└──────────┬──────────────┘
           │ 2. POST /api/register-student
           │    { name, registrationNumber, ... }
           ▼
┌─────────────────────────┐
│   Express Server        │
│   /routes/              │
│   registrations.js      │
└──────────┬──────────────┘
           │ 3. Validate Data
           │ 4. Check for duplicates
           ▼
┌─────────────────────────┐
│   Mongoose Model        │
│   Registration.js       │
└──────────┬──────────────┘
           │ 5. Save to MongoDB
           ▼
┌─────────────────────────┐
│   MongoDB Database      │
│   registrations         │
│   collection            │
└──────────┬──────────────┘
           │ 6. Success Response
           ▼
┌─────────────────────────┐
│   Frontend              │
│   (Show success msg)    │
└──────────┬──────────────┘
           │ 7. Notify Admin
           │    (Real-time notification)
           ▼
┌─────────────────────────┐
│   Admin Dashboard       │
│   (Badge update)        │
└─────────────────────────┘
```

### 2. Admin Approval Flow

```
┌─────────────┐
│    Admin    │
└──────┬──────┘
       │ 1. View Pending Registrations
       │    GET /api/admin/registrations
       ▼
┌─────────────────────────┐
│   Admin Dashboard       │
│   (List registrations)  │
└──────────┬──────────────┘
           │ 2. Click "Approve"
           │    Enter email
           ▼
┌─────────────────────────┐
│   Approval Dialog       │
│   (React Component)     │
└──────────┬──────────────┘
           │ 3. POST /api/admin/approve-registration
           │    { registrationNumber, email }
           │    Authorization: Bearer <JWT_TOKEN>
           ▼
┌─────────────────────────┐
│   Express Server        │
│   /routes/              │
│   registrations.js      │
└──────────┬──────────────┘
           │ 4. Verify JWT Token
           │ 5. Check admin role
           ▼
┌─────────────────────────┐
│   Middleware            │
│   authenticateAdmin     │
└──────────┬──────────────┘
           │ 6. Update registration
           │    - status: 'approved'
           │    - approvedAt: now
           │    - email: provided
           ▼
┌─────────────────────────┐
│   MongoDB Database      │
│   Update registration   │
└──────────┬──────────────┘
           │ 7. If category = 'Alumni'
           │    Create alumni profile
           ▼
┌─────────────────────────┐
│   MongoDB Database      │
│   Create alumni doc     │
└──────────┬──────────────┘
           │ 8. Success Response
           │    { canLoginAt: +5 minutes }
           ▼
┌─────────────────────────┐
│   Admin Dashboard       │
│   (Show success msg)    │
└─────────────────────────┘
```

### 3. Student Login with 5-Minute Delay

```
┌─────────────┐
│   Student   │
└──────┬──────┘
       │ 1. Enter Registration Number
       ▼
┌─────────────────────────┐
│   Login Form            │
│   (React Component)     │
└──────────┬──────────────┘
           │ 2. POST /api/student-login
           │    { registrationNumber }
           ▼
┌─────────────────────────┐
│   Express Server        │
│   /routes/auth.js       │
└──────────┬──────────────┘
           │ 3. Find registration
           ▼
┌─────────────────────────┐
│   MongoDB Database      │
│   Query registrations   │
└──────────┬──────────────┘
           │ 4. Check status
           ├─► pending? → Return pending msg
           ├─► rejected? → Return rejected msg
           └─► approved? ↓
                          │
┌─────────────────────────┴─────┐
│   Calculate time difference   │
│   now - approvedAt            │
└──────────┬────────────────────┘
           │
           ├─► < 5 minutes?
           │   Return { approved: false,
           │            status: 'processing',
           │            remainingSeconds: X }
           │
           └─► >= 5 minutes?
               Generate JWT Token
               Return { approved: true,
                       token, email, name }
                          ▼
┌─────────────────────────┐
│   Frontend              │
│   Save token            │
│   Redirect to Dashboard │
└─────────────────────────┘
```

### 4. Authentication Flow

```
┌──────────────────────────────────────────────────────┐
│                  LOGIN REQUEST                        │
└──────────────┬───────────────────────────────────────┘
               │
      ┌────────┴────────┐
      │                 │
      ▼                 ▼
┌──────────┐      ┌──────────┐
│  Admin   │      │ Student  │
│  Login   │      │  Login   │
└────┬─────┘      └────┬─────┘
     │                 │
     │ username        │ registrationNumber
     │ password        │
     ▼                 ▼
┌─────────────────────────────┐
│   Express Auth Routes       │
│   /api/admin-login          │
│   /api/student-login        │
└────────┬────────────────────┘
         │
         │ Validate credentials
         │ Check delays
         ▼
┌─────────────────────────────┐
│   Generate JWT Token        │
│   jwt.sign({ id, role })    │
└────────┬────────────────────┘
         │
         │ Return token
         ▼
┌─────────────────────────────┐
│   Frontend                  │
│   localStorage.setItem(     │
│     'auth_token', token)    │
└────────┬────────────────────┘
         │
         │ Subsequent requests
         ▼
┌─────────────────────────────┐
│   API Requests              │
│   Authorization: Bearer     │
│   <TOKEN>                   │
└────────┬────────────────────┘
         │
         │ Verify token
         ▼
┌─────────────────────────────┐
│   Middleware                │
│   authenticateAdmin or      │
│   authenticateStudent       │
└────────┬────────────────────┘
         │
         │ jwt.verify(token)
         ├─► Valid? Continue to route
         └─► Invalid? Return 401
```

## Technology Stack Details

### Frontend Stack
```
React 18.x
├── TypeScript 5.x
├── Tailwind CSS 4.x
├── shadcn/ui Components
│   ├── 50+ UI Components
│   ├── Radix UI Primitives
│   └── Class Variance Authority
├── React Router (implicit)
├── Lucide React Icons
└── Date-fns / Day.js
```

### Backend Stack
```
Node.js 18+
└── Express.js 4.18
    ├── Mongoose 8.0 (MongoDB ODM)
    ├── Authentication
    │   ├── bcryptjs 2.4 (Password Hashing)
    │   └── jsonwebtoken 9.0 (JWT Tokens)
    ├── Security
    │   ├── helmet 7.1 (Security Headers)
    │   ├── cors 2.8 (CORS)
    │   └── express-validator 7.0
    └── Utilities
        ├── dotenv 16.3 (Environment)
        └── morgan 1.10 (Logging)
```

### Database
```
MongoDB 4.4+
├── Collections
│   ├── admins
│   ├── registrations
│   ├── alumni
│   ├── events
│   ├── mentorshiprequests
│   └── sessions
└── Indexes
    ├── registrationNumber (unique)
    ├── email (unique)
    ├── status
    └── timestamps
```

## Security Architecture

```
┌─────────────────────────────────────────────────────┐
│               SECURITY LAYERS                        │
├─────────────────────────────────────────────────────┤
│                                                      │
│  Layer 1: Transport Security                        │
│  ├─ HTTPS (in production)                           │
│  └─ Secure headers (helmet)                         │
│                                                      │
│  Layer 2: CORS Protection                           │
│  ├─ Allowed origins only                            │
│  └─ Credentials enabled                             │
│                                                      │
│  Layer 3: Authentication                            │
│  ├─ JWT tokens with expiration                      │
│  ├─ bcrypt password hashing (salt rounds: 10)       │
│  └─ Token verification on each request              │
│                                                      │
│  Layer 4: Authorization                             │
│  ├─ Role-based access control                       │
│  ├─ Admin routes protected                          │
│  └─ Student routes protected                        │
│                                                      │
│  Layer 5: Input Validation                          │
│  ├─ Mongoose schema validation                      │
│  ├─ Express validator                               │
│  └─ Type checking (TypeScript)                      │
│                                                      │
│  Layer 6: Database Security                         │
│  ├─ MongoDB authentication                          │
│  ├─ Connection encryption                           │
│  └─ Unique constraints                              │
│                                                      │
└─────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌──────────────────────────────────────────────────────────┐
│                  PRODUCTION DEPLOYMENT                    │
└──────────────────────────────────────────────────────────┘

┌─────────────────┐
│     Users       │
└────────┬────────┘
         │ HTTPS
         ▼
┌─────────────────────────┐
│   CDN / Load Balancer   │
│   (Cloudflare / AWS)    │
└────────┬────────────────┘
         │
    ┌────┴─────┐
    │          │
    ▼          ▼
┌─────────┐  ┌──────────────────┐
│ Frontend│  │  Backend API     │
│ (Vercel)│  │  (Render/Railway)│
└─────────┘  └────────┬─────────┘
                      │
                      │ Mongoose
                      ▼
             ┌──────────────────┐
             │  MongoDB Atlas   │
             │  (Cloud DB)      │
             └──────────────────┘
```

### Recommended Hosting

**Frontend:**
- Vercel (recommended)
- Netlify
- Cloudflare Pages

**Backend:**
- Render (free tier available)
- Railway
- Heroku
- DigitalOcean App Platform

**Database:**
- MongoDB Atlas (free M0 cluster)

## File Structure

```
alumniconnect/
│
├── Frontend (React)
│   ├── components/
│   │   ├── AdminDashboard.tsx
│   │   ├── StudentDashboard.tsx
│   │   ├── AlumniDirectory.tsx
│   │   ├── AuthSelector.tsx
│   │   └── ui/ (shadcn components)
│   ├── utils/
│   │   └── supabase/
│   │       └── client.ts (API client)
│   ├── data/
│   │   └── mockData.ts
│   └── App.tsx
│
├── Backend (Express)
│   ├── server/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── models/
│   │   │   ├── Admin.js
│   │   │   ├── Registration.js
│   │   │   ├── Alumni.js
│   │   │   ├── Event.js
│   │   │   ├── MentorshipRequest.js
│   │   │   └── Session.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── registrations.js
│   │   │   ├── alumni.js
│   │   │   ├── events.js
│   │   │   └── mentorships.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── scripts/
│   │   │   └── seed.js
│   │   └── server.js
│   └── .env
│
└── Documentation
    ├── README.md
    ├── BACKEND_SETUP.md
    ├── RUN_APPLICATION.md
    ├── ARCHITECTURE.md (this file)
    └── backend-spec/
```

## Performance Considerations

### Frontend Optimization
- React component memoization
- Lazy loading for routes
- Image optimization
- Code splitting
- Bundle size optimization

### Backend Optimization
- Database indexing
- Query optimization
- Caching strategies
- Connection pooling
- Rate limiting

### Database Optimization
- Compound indexes
- Query projections
- Pagination
- Aggregation pipelines
- Regular maintenance

## Scalability

### Horizontal Scaling
```
┌───────────┐     ┌───────────┐     ┌───────────┐
│  Server 1 │     │  Server 2 │     │  Server N │
└─────┬─────┘     └─────┬─────┘     └─────┬─────┘
      │                 │                 │
      └─────────────────┼─────────────────┘
                        │
                        ▼
              ┌──────────────────┐
              │  MongoDB Cluster │
              │  (Replica Set)   │
              └──────────────────┘
```

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Add caching layer (Redis)
- CDN for static assets

---

**This architecture supports:**
- ✅ Thousands of users
- ✅ Millions of records
- ✅ High availability
- ✅ Data persistence
- ✅ Security compliance
- ✅ Horizontal scaling
- ✅ Easy maintenance
