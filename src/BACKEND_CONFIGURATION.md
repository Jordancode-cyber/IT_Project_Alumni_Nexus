# Backend Configuration Guide

Your AlumniConnect app now supports **three backend modes**:

## 🎯 Backend Modes

### 1. Mock Mode (Current - No Backend Needed) ✅

Perfect for development and testing without needing any backend server.

**Features:**
- ✅ Works immediately without setup
- ✅ No network calls (all in-memory)
- ✅ Admin login: root/110022
- ✅ Student registration & approval flow
- ✅ Data persists during session only
- ✅ Perfect for UI development

**Current Status:** **ACTIVE** ✅

---

### 2. Express Mode (For Your New Backend)

Use this when you deploy your Express + MongoDB backend.

**Setup Required:**
1. Build and deploy your Express backend (see `/backend-spec/`)
2. Update `EXPRESS_API_URL` in `/utils/supabase/client.ts`
3. Change `BACKEND_MODE` to `'express'`

---

### 3. Supabase Mode (Original Backend)

Use the original Supabase backend with Edge Functions.

**Setup Required:**
1. Deploy Supabase Edge Function
2. Change `BACKEND_MODE` to `'supabase'`

---

## 🔧 How to Switch Modes

### File: `/utils/supabase/client.ts`

```typescript
// Line 8-9: Change this constant
const BACKEND_MODE: 'mock' | 'supabase' | 'express' = 'mock';  // ← Change here

// Line 12: Update Express URL when ready
const EXPRESS_API_URL = 'http://localhost:3000/api/v1';  // ← Update for production
```

### Switch to Mock Mode (Default)
```typescript
const BACKEND_MODE: 'mock' | 'supabase' | 'express' = 'mock';
```

### Switch to Express Mode
```typescript
const BACKEND_MODE: 'mock' | 'supabase' | 'express' = 'express';
const EXPRESS_API_URL = 'https://your-api-domain.com/api/v1';
```

### Switch to Supabase Mode
```typescript
const BACKEND_MODE: 'mock' | 'supabase' | 'express' = 'supabase';
```

---

## 🎬 Testing Each Mode

### Mock Mode (Current)
```bash
# Just run the app - no backend needed!
npm run dev

# Test with these credentials:
Admin: root / 110022
```

**What works:**
- ✅ Admin login
- ✅ Student registration submission
- ✅ Admin can approve/reject registrations
- ✅ Student login after approval
- ✅ All UI features

**What doesn't persist:**
- ❌ Data resets on page refresh
- ❌ No real database

---

### Express Mode

**Step 1: Start Express Backend**
```bash
cd alumniconnect-backend
npm run dev
```

**Step 2: Update Frontend Config**
```typescript
// /utils/supabase/client.ts
const BACKEND_MODE = 'express';
const EXPRESS_API_URL = 'http://localhost:3000/api/v1';
```

**Step 3: Run Frontend**
```bash
npm run dev
```

**What works:**
- ✅ Real backend API calls
- ✅ MongoDB database persistence
- ✅ JWT authentication
- ✅ All features persist across refreshes

---

### Supabase Mode

**Step 1: Deploy Edge Function**
```bash
supabase functions deploy server
```

**Step 2: Update Frontend Config**
```typescript
// /utils/supabase/client.ts
const BACKEND_MODE = 'supabase';
```

**Step 3: Run Frontend**
```bash
npm run dev
```

---

## 🐛 Troubleshooting

### "Failed to fetch" Error

**In Mock Mode:**
- This should never happen. Check console for errors.

**In Express Mode:**
```bash
# Make sure Express is running:
cd alumniconnect-backend
npm run dev

# Check if accessible:
curl http://localhost:3000/api/v1/health
```

**Common Fixes:**
- Ensure Express backend is running on correct port
- Check CORS settings in Express
- Verify EXPRESS_API_URL matches your backend URL
- For production, use HTTPS URL

**In Supabase Mode:**
- Check if Edge Function is deployed
- Verify Supabase project is active
- Check network connectivity

---

## 📊 Comparison Table

| Feature | Mock Mode | Express Mode | Supabase Mode |
|---------|-----------|--------------|---------------|
| **Setup Time** | None | Medium | Medium |
| **Backend Needed** | No | Yes | Yes |
| **Data Persistence** | Session only | Yes (MongoDB) | Yes (PostgreSQL) |
| **Internet Required** | No | Yes | Yes |
| **Best For** | Development/Demo | Production | Original setup |
| **Database** | In-memory | MongoDB | PostgreSQL |
| **Auth** | localStorage | JWT | Supabase Auth |

---

## 🚀 Recommended Workflow

### Phase 1: Development (Current)
```typescript
BACKEND_MODE = 'mock'
```
✅ Develop UI and features
✅ No backend needed
✅ Fast iteration

### Phase 2: Local Backend Testing
```typescript
BACKEND_MODE = 'express'
EXPRESS_API_URL = 'http://localhost:3000/api/v1'
```
✅ Test with real Express backend locally
✅ Verify API integration

### Phase 3: Production
```typescript
BACKEND_MODE = 'express'
EXPRESS_API_URL = 'https://api.alumniconnect.com/api/v1'
```
✅ Deploy Express to cloud (Render, Railway, etc.)
✅ Deploy MongoDB Atlas
✅ Update URL to production
✅ Test end-to-end

---

## 🎯 Current Status

**Mode:** Mock ✅  
**Status:** Working - No backend required  
**Test Credentials:** root / 110022

**Next Steps:**
1. Continue developing UI in mock mode
2. When ready, build Express backend from `/backend-spec/`
3. Switch to express mode
4. Deploy to production

---

## 💡 Pro Tips

1. **Development:** Stay in mock mode for rapid UI development
2. **Testing:** Switch to express mode when testing backend integration
3. **Production:** Use express mode with deployed backend
4. **Debugging:** Check browser console for API request logs

---

## 🔐 Authentication in Each Mode

### Mock Mode
- Stores token in `localStorage`
- No real JWT validation
- User data in `localStorage`

### Express Mode
- Real JWT tokens from backend
- Token stored in `localStorage`
- Validated on each request

### Supabase Mode
- Supabase Auth tokens
- Managed by Supabase SDK
- Stored securely by Supabase

---

## 📝 Environment Variables

Create `.env.local` for configuration:

```env
# Optional: Override backend mode
VITE_BACKEND_MODE=mock

# Express backend URL (when using express mode)
VITE_EXPRESS_API_URL=http://localhost:3000/api/v1
```

Then update the code to read from env:
```typescript
const BACKEND_MODE = import.meta.env.VITE_BACKEND_MODE || 'mock';
const EXPRESS_API_URL = import.meta.env.VITE_EXPRESS_API_URL || 'http://localhost:3000/api/v1';
```

---

## ✅ Verification Checklist

**Mock Mode Working:**
- [ ] Can login as admin (root/110022)
- [ ] Can submit student registration
- [ ] Admin can see pending registrations
- [ ] Admin can approve registration
- [ ] Student can login after approval

**Express Mode Working:**
- [ ] Express backend is running
- [ ] Can access health endpoint
- [ ] Frontend can login as admin
- [ ] Data persists after refresh

**Production Ready:**
- [ ] Express deployed to cloud
- [ ] MongoDB Atlas configured
- [ ] HTTPS enabled
- [ ] CORS configured
- [ ] Environment variables set
- [ ] Frontend pointing to production API

---

Need help? Check the error messages in browser console!
