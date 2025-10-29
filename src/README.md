# AlumniConnect - Mentorship Platform

A comprehensive platform connecting students with alumni mentors, featuring registration management, mentorship requests, session scheduling, and event coordination.

---

## 🚨 GETTING "FAILED TO FETCH" ERROR?

**Your backend server is not running!**

### ⚡ Quick Fix (Copy & Paste):

**Terminal 1 (Backend):**
```bash
cd server
npm install
npm run seed
npm start    # ← KEEP THIS RUNNING!
```
Expected: `🚀 Server running on port 5001`

**Terminal 2 (Frontend) - Open NEW terminal:**
```bash
npm install
npm run dev  # ← KEEP THIS RUNNING TOO!
```
Expected: `➜  Local:   http://localhost:5173/`

**Then open browser:** http://localhost:5173

✅ **Should see:** Green badge "Production - Express + MongoDB"

### 📚 Detailed Help:
- 🎯 **[FIX_NOW.md](./FIX_NOW.md)** - One-page quick fix ⭐ START HERE
- 📋 **[EXACT_STEPS.md](./EXACT_STEPS.md)** - Detailed step-by-step guide
- 🎨 **[VISUAL_ERROR_FIX.md](./VISUAL_ERROR_FIX.md)** - Visual diagrams
- ✅ **[CHECKLIST.md](./CHECKLIST.md)** - Startup checklist
- 📖 **[SOLUTION_SUMMARY.md](./SOLUTION_SUMMARY.md)** - Complete explanation

### ⚠️ Common Issue: MongoDB Not Running?
```bash
mongosh  # Test if MongoDB is running

# If fails, start MongoDB:
brew services start mongodb-community  # macOS
sudo systemctl start mongod           # Linux
```

---

## 🎯 NEW USER? START HERE!

### Just Cloned the Repo?

**👉 [START_HERE.md](./START_HERE.md) - Complete setup guide in 5 minutes**

### Need Help?

- **[START_SERVER.md](./START_SERVER.md)** - How to start the backend server
- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Fix common problems
- **[CHECK_SETUP.md](./CHECK_SETUP.md)** - Verify your setup
- **[DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)** - Find any documentation

---

## 🚀 Quick Start

### Option 1: Full Stack (Production Mode) - Recommended

**Environment files (`.env`) are already created for you!**

```bash
# 1. Install MongoDB
brew install mongodb-community  # macOS
# OR use MongoDB Atlas (cloud)

# 2. Start MongoDB
brew services start mongodb-community

# 3. Install backend dependencies
cd server
npm install

# 4. Seed database
npm run seed

# 5. Start backend (Terminal 1)
npm start

# 6. Install frontend dependencies (Terminal 2 - from root)
cd ..
npm install

# 7. Start frontend
npm run dev
```

**Open:** http://localhost:5173

**See:** [START_HERE.md](./START_HERE.md) for detailed step-by-step instructions.

### Option 2: Mock Mode (No Backend)

```bash
# 1. Set environment to mock mode
# Edit /.env: VITE_BACKEND_MODE=mock

# 2. Install and run
npm install
npm run dev
```

---

## ✨ Current Status

**✅ PRODUCTION-READY WITH EXPRESS + MONGODB BACKEND**

- ✅ Full Express.js + MongoDB backend implemented
- ✅ JWT authentication
- ✅ Real-time admin notifications
- ✅ 5-minute setup period after approval
- ✅ Complete CRUD operations
- ✅ Mock mode still available for testing
- ✅ All features fully functional

### Test Credentials
- **Admin:** `root` / `110022`
- **Student:** Register → Admin approves → Wait 5 minutes → Login

### Registration Workflow ⏱️
Students register → Admin gets notified → Admin approves with email → 5-minute processing → Student can login

See **[REGISTRATION_WORKFLOW.md](./REGISTRATION_WORKFLOW.md)** and **[BACKEND_SETUP.md](./BACKEND_SETUP.md)** for complete details.

---

## 📁 Project Structure

```
├── App.tsx                    # Main application
├── components/                # React components
│   ├── AdminDashboard.tsx    # Admin control panel
│   ├── StudentDashboard.tsx  # Student dashboard
│   ├── AlumniDirectory.tsx   # Browse mentors
│   ├── AuthSelector.tsx      # Login/Register selection
│   └── ...
├── backend-spec/             # 📚 Backend Documentation
│   ├── API_SPECIFICATION.md  # Complete API docs
│   ├── DATABASE_SCHEMA.md    # MongoDB schemas
│   ├── IMPLEMENTATION_GUIDE.md # Build Express backend
│   ├── FLUTTER_INTEGRATION.md # Flutter app guide
│   └── README.md             # Backend overview
├── utils/
│   └── supabase/
│       └── client.ts         # ⚙️ Backend configuration
└── styles/
    └── globals.css           # Global styles
```

---

## 🎯 Features

### For Students
- ✅ Register and get admin approval
- ✅ Browse alumni directory
- ✅ Request mentorship
- ✅ Schedule sessions
- ✅ View calendar
- ✅ Track mentorship requests

### For Alumni
- ✅ Create profile
- ✅ Set availability
- ✅ Manage mentorship requests
- ✅ Schedule sessions
- ✅ Track mentees

### For Admins
- ✅ Review registrations
- ✅ Approve/reject students
- ✅ Manage users
- ✅ Platform oversight

### General
- ✅ Responsive design (mobile & desktop)
- ✅ Event management
- ✅ Calendar integration
- ✅ Real-time notifications
- ✅ Dark mode support

---

## 🔄 Backend Modes

This app supports **two backend modes**:

### 1. Production Mode (Default) ✅
- **Express.js + MongoDB backend**
- Real API with JWT authentication
- MongoDB database (local or Atlas)
- Persistent data storage
- Production-ready
- **Complete implementation in `/server` directory**

See **[BACKEND_SETUP.md](./BACKEND_SETUP.md)** for setup guide.

### 2. Mock Mode
- **No backend needed**
- In-memory data storage
- Perfect for quick testing
- Data resets on refresh
- Pre-loaded sample data

**Switch modes** in `/.env`:
```env
# Production mode
VITE_BACKEND_MODE=production

# Mock mode
VITE_BACKEND_MODE=mock
```

See **[RUN_APPLICATION.md](./RUN_APPLICATION.md)** for details.

---

## 📚 Documentation

### Getting Started
- **[RUN_APPLICATION.md](./RUN_APPLICATION.md)** - **START HERE!** 🚀
- **[BACKEND_SETUP.md](./BACKEND_SETUP.md)** - Complete backend setup guide
- **[QUICK_START.md](./QUICK_START.md)** - Quick reference
- **[USAGE_GUIDE.md](./USAGE_GUIDE.md)** - How to use features
- **[TEST_CREDENTIALS.md](./TEST_CREDENTIALS.md)** - Login credentials

### Backend Documentation
- **[server/README.md](./server/README.md)** - Backend server overview
- **[backend-spec/API_SPECIFICATION.md](./backend-spec/API_SPECIFICATION.md)** - Complete API reference
- **[backend-spec/DATABASE_SCHEMA.md](./backend-spec/DATABASE_SCHEMA.md)** - MongoDB schemas
- **[REGISTRATION_WORKFLOW.md](./REGISTRATION_WORKFLOW.md)** - Registration flow details

### Mobile Development
- **[backend-spec/FLUTTER_INTEGRATION.md](./backend-spec/FLUTTER_INTEGRATION.md)** - Flutter app guide
- **[MOBILE_GUIDE.md](./MOBILE_GUIDE.md)** - Mobile-first features

### Design & Customization
- **[designs/README.md](./designs/README.md)** - Design system
- **[designs/CUSTOMIZATION_EXAMPLES.md](./designs/CUSTOMIZATION_EXAMPLES.md)** - Customize UI

---

## 🛠️ Tech Stack

### Frontend (Current)
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Lucide Icons** - Icon system

### Backend (Implemented)

#### Express + MongoDB (Production)
- **Express.js** - REST API server
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Secure authentication
- **bcryptjs** - Password hashing
- **Complete implementation in `/server` directory**

#### Mock Mode (Development)
- In-memory storage with localStorage
- No backend setup required
- Pre-loaded sample data
- Perfect for quick testing

---

## 🎨 UI Components

Built with **shadcn/ui**:
- Buttons, Inputs, Forms
- Dialogs, Sheets, Popovers
- Cards, Badges, Avatars
- Tables, Calendars, Charts
- Navigation, Breadcrumbs
- And 40+ more components

See [components/ui/](./components/ui/) for all available components.

---

## 📱 Responsive Design

The app works perfectly on:
- 📱 **Mobile** - Touch-optimized interface
- 💻 **Desktop** - Full-featured experience
- 📱 **Tablet** - Adaptive layout

---

## 🔐 Authentication

### Current (Mock Mode)
- Local storage based
- No real validation
- Perfect for testing

### With Express Backend
- JWT tokens
- Bcrypt password hashing
- Secure sessions

### With Supabase
- Supabase Auth
- Email verification
- Password recovery

---

## 🚦 Getting Started Guide

### 1. Clone & Install
```bash
git clone <your-repo>
cd alumniconnect
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Test the App
Open http://localhost:5173

**Login as Admin:**
- Username: `root`
- Password: `110022`

**Register as Student:**
- Click "Register as Student"
- Fill form and submit
- Login as admin to approve
- Login as student with registration number

### 4. (Optional) Setup Express Backend
When you need real persistence:
1. Follow [backend-spec/IMPLEMENTATION_GUIDE.md](./backend-spec/IMPLEMENTATION_GUIDE.md)
2. Deploy Express backend
3. Update `/utils/supabase/client.ts`
4. Switch mode to `'express'`

---

## 🎯 Development Workflow

### Phase 1: UI Development (Current)
```typescript
// /utils/supabase/client.ts
const BACKEND_MODE = 'mock';  // ✅ Current
```
- Build UI components
- Test user flows
- Iterate quickly
- No backend needed

### Phase 2: Backend Integration
```typescript
const BACKEND_MODE = 'express';
const EXPRESS_API_URL = 'http://localhost:3000/api/v1';
```
- Build Express backend
- Connect frontend
- Test with real data

### Phase 3: Production
```typescript
const BACKEND_MODE = 'express';
const EXPRESS_API_URL = 'https://api.yourdomain.com/api/v1';
```
- Deploy backend to cloud
- Deploy frontend
- Go live!

---

## 📦 Build for Production

```bash
# Build the app
npm run build

# Preview production build
npm run preview
```

---

## 🧪 Testing

### Manual Testing
All features work in mock mode:
- Admin login and dashboard
- Student registration flow
- Alumni directory browsing
- Mentorship requests
- Session scheduling

### Test Data
Mock alumni data is pre-loaded. See [data/mockData.ts](./data/mockData.ts).

---

## 🌐 Deployment

### Frontend
Deploy to:
- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- **Cloudflare Pages**

### Backend (Express)
Deploy to:
- **Render** (free tier)
- **Railway**
- **Heroku**
- **AWS/DigitalOcean**

### Database (MongoDB)
Use **MongoDB Atlas** (free tier available)

See deployment guides in [backend-spec/](./backend-spec/)

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📄 License

MIT License - feel free to use this project for your own purposes.

---

## 🆘 Support

### Documentation
- Start with [QUICK_START.md](./QUICK_START.md)
- Check [BACKEND_CONFIGURATION.md](./BACKEND_CONFIGURATION.md)
- Browse [backend-spec/](./backend-spec/)

### Common Issues

**"Failed to fetch" error**
- ✅ Fixed! Now using mock mode
- No backend needed for development

**Need real backend?**
- Follow [backend-spec/IMPLEMENTATION_GUIDE.md](./backend-spec/IMPLEMENTATION_GUIDE.md)

**Want mobile app?**
- See [backend-spec/FLUTTER_INTEGRATION.md](./backend-spec/FLUTTER_INTEGRATION.md)

---

## 🎓 Educational Use

This project is perfect for:
- Learning React & TypeScript
- Understanding REST APIs
- Building full-stack apps
- Mobile development with Flutter
- Database design
- Authentication flows

---

## 🌟 Features Roadmap

- [x] Admin dashboard
- [x] Student registration
- [x] Alumni directory
- [x] Mentorship requests
- [x] Session scheduling
- [x] Event management
- [x] Calendar view
- [x] Mock backend mode
- [ ] Real-time chat
- [ ] Email notifications
- [ ] File uploads
- [ ] Video calls integration
- [ ] Analytics dashboard
- [ ] Mobile app (Flutter)

---

## 📞 Contact

For questions or support:
- Check documentation files
- Review backend specifications
- Open an issue on GitHub

---

## 🙏 Acknowledgments

- **shadcn/ui** - Beautiful component library
- **Tailwind CSS** - Styling framework
- **Lucide Icons** - Icon system
- **React** - UI framework

---

**Built with ❤️ for connecting students and alumni**

🎓 **AlumniConnect** - Empowering the next generation through mentorship

---

## 🚀 Ready to Start?

1. **Read:** [QUICK_START.md](./QUICK_START.md)
2. **Test:** Login as admin (root/110022)
3. **Build:** Create features
4. **Deploy:** When ready, add real backend

**Happy coding! 🎉**
