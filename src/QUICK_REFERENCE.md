# Quick Reference - Registration Workflow

## ⏱️ Timeline

```
Registration → Notification → Approval → 5 Min Wait → Login
```

---

## 🎯 Quick Test

### 1. Register
```
Sign In → Register → Fill Form → Submit
```

### 2. Admin Approves
```
Login (root/110022) → Dashboard → Pending → Approve → Enter Email
```

### 3. Wait & Login
```
Wait 5 minutes → Student Login → Enter Reg # → Success!
```

---

## 🔔 Notifications

| Event | Admin Sees | Student Sees |
|-------|------------|--------------|
| Registration | 🔔 Toast + Badge | ✅ Submitted |
| Approval | ✅ Success | ⏳ Wait 5 min |
| Ready | - | ✅ Can login |

---

## ⏲️ Timing

- **Submit to Approval**: Instant
- **Approval to Login**: 5 minutes
- **Admin Refresh**: Every 10 seconds

---

## 📊 Status Flow

```
Pending → Approved → Processing → Active
   ↓
Rejected (Dead end)
```

---

## 🔐 Test Credentials

**Admin:**
- Username: `root`
- Password: `110022`

**Student (after approval):**
- Use registration number
- Example: `2021/BIT/001`

---

## 🎨 Visual Indicators

**Admin Dashboard:**
- 🔴 Red badge = New registrations
- 🟡 Yellow icon = Pending
- 🟢 Green icon = Approved
- 🔴 Red icon = Rejected

**Student Login:**
- ⏳ Timer = Wait period
- ✅ Green = Success
- ❌ Red = Error

---

## 📱 Console Logs

```javascript
// Registration
🔔 NEW REGISTRATION NOTIFICATION

// Approval
✅ Registration Approved: { canLoginAt: "..." }

// Login attempt (early)
ℹ️ Account setup in progress: 180 seconds remaining

// Login success
✅ Login successful
```

---

## 🔧 API Endpoints

```
POST /register-student     → Submit
GET  /admin/registrations → View
POST /admin/approve        → Approve
POST /student-login        → Login
```

---

## ⚡ Quick Commands

**Open Console:**
```
F12 or Ctrl+Shift+I
```

**Watch Logs:**
```javascript
// Look for:
🔔 🎭 ✅ ℹ️ emojis
```

**Test Timer:**
```javascript
// In console
localStorage.getItem('currentUser')
```

---

## 🎯 Checklist

- [ ] Student registers
- [ ] Admin sees notification
- [ ] Admin approves with email
- [ ] Console shows approval time
- [ ] Student waits 5 minutes
- [ ] Student logs in successfully
- [ ] Dashboard loads

---

## 🆘 Quick Fixes

**No notification?**
→ Check admin dashboard is open

**Can't login yet?**
→ Wait full 5 minutes

**Wrong time?**
→ Check console for canLoginAt

**Badge stuck?**
→ Click Pending tab to clear

---

See [REGISTRATION_WORKFLOW.md](./REGISTRATION_WORKFLOW.md) for details!
