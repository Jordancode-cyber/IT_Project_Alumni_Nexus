# Registration Workflow Diagram

## 🔄 Complete Flow Visualization

```
┌─────────────────────────────────────────────────────────────────┐
│                     STUDENT REGISTRATION FLOW                    │
└─────────────────────────────────────────────────────────────────┘

┌──────────┐
│ STUDENT  │
└────┬─────┘
     │
     │ 1. Fill Registration Form
     │    - Name
     │    - Reg Number  
     │    - Program
     │    - Year, Gender
     ↓
┌────────────────┐
│ SUBMIT FORM    │
└────┬───────────┘
     │
     │ 2. API: POST /register-student
     ↓
┌─────────────────────────────────┐
│ MOCK STORAGE / DATABASE         │
│                                 │
│ {                               │
│   name: "John Doe",             │
│   regNumber: "2021/BIT/001",   │
│   status: "pending",            │
│   submittedAt: "10:00 AM"       │
│ }                               │
└────┬────────────────────────────┘
     │
     │ 3. Trigger Notifications
     ↓
┌──────────────────────────────────┐
│  ADMIN NOTIFICATION SYSTEM       │
│                                  │
│  ┌────────────────────────────┐ │
│  │ 🔔 Toast Notification      │ │
│  │ "New Registration!"        │ │
│  └────────────────────────────┘ │
│                                  │
│  ┌────────────────────────────┐ │
│  │ 🔴 Badge on Pending Tab    │ │
│  └────────────────────────────┘ │
│                                  │
│  ┌────────────────────────────┐ │
│  │ 📢 Browser Notification    │ │
│  └────────────────────────────┘ │
│                                  │
│  ┌────────────────────────────┐ │
│  │ 🔄 Auto-refresh (10s)      │ │
│  └────────────────────────────┘ │
└───────┬──────────────────────────┘
        │
        │ 4. Admin Reviews
        ↓
   ┌──────────┐
   │  ADMIN   │
   └────┬─────┘
        │
        │ 5. Click "Approve"
        │    Enter Email
        ↓
┌────────────────────┐
│ APPROVAL MODAL     │
│                    │
│ Email: ________    │
│ [Approve] [Cancel] │
└────┬───────────────┘
     │
     │ 6. API: POST /admin/approve-registration
     ↓
┌─────────────────────────────────────┐
│ UPDATE DATABASE                     │
│                                     │
│ {                                   │
│   status: "approved",               │
│   email: "john@university.edu",     │
│   approvedAt: "10:05:00 AM",       │
│   approvedBy: "admin-1"             │
│ }                                   │
└────┬────────────────────────────────┘
     │
     │ 7. Start 5-Minute Timer
     ↓
┌──────────────────────────────┐
│   5-MINUTE SETUP PERIOD      │
│                              │
│   10:05 AM ─────────→ 10:10 AM│
│                              │
│   ▓▓▓▓▓▓▓▓▓▓░░░░░░░  60%   │
│                              │
│   Account Setup...           │
│   - Creating user            │
│   - Configuring permissions  │
│   - Syncing database         │
└────┬─────────────────────────┘
     │
     │ During this time...
     ↓
┌─────────────────────────────────┐
│  STUDENT TRIES TO LOGIN         │
│  (Before 5 minutes)             │
│                                 │
│  ┌────────────────────────────┐│
│  │ ⏳ Account Setup           ││
│  │                            ││
│  │ Please wait 3m 15s         ││
│  │                            ││
│  │ Your account is being      ││
│  │ configured...              ││
│  └────────────────────────────┘│
└─────────────────────────────────┘
     │
     │ After 5 minutes...
     ↓
┌──────────────────────────────┐
│  TIMER COMPLETE ✅           │
│                              │
│  10:10 AM - Ready to Login!  │
└────┬─────────────────────────┘
     │
     │ 8. Student Logs In
     ↓
┌──────────┐
│ STUDENT  │
└────┬─────┘
     │
     │ 9. Enter Registration Number
     │    API: POST /student-login
     ↓
┌─────────────────────────────┐
│ SYSTEM CHECKS               │
│                             │
│ approvedAt: "10:05 AM"      │
│ now: "10:11 AM"             │
│ difference: 6 minutes       │
│                             │
│ ✅ 6 min >= 5 min           │
│ → ALLOW LOGIN               │
└────┬────────────────────────┘
     │
     │ 10. Create Session
     ↓
┌─────────────────────────────┐
│ LOGIN SUCCESS ✅            │
│                             │
│ Token: "mock-student-..."   │
│ User: {                     │
│   id: "student-2021/..."    │
│   email: "john@..."         │
│   name: "John Doe"          │
│   type: "student"           │
│ }                           │
└────┬────────────────────────┘
     │
     │ 11. Store Session
     ↓
┌─────────────────────────────┐
│ LOCALSTORAGE                │
│                             │
│ auth_token: "..."           │
│ currentUser: {...}          │
└────┬────────────────────────┘
     │
     │ 12. Redirect
     ↓
┌─────────────────────────────┐
│ STUDENT DASHBOARD 🎉        │
│                             │
│ Welcome, John Doe!          │
│                             │
│ - My Mentorships            │
│ - Browse Alumni             │
│ - Upcoming Sessions         │
│ - Events                    │
└─────────────────────────────┘
```

---

## 🔔 Notification Flow

```
┌─────────────┐
│ STUDENT     │
│ REGISTERS   │
└──────┬──────┘
       │
       │ triggers
       ↓
┌────────────────────────────────┐
│  NOTIFICATION DISPATCHER       │
└────┬───────┬──────────┬────────┘
     │       │          │
     ↓       ↓          ↓
┌────────┐ ┌────────┐ ┌──────────┐
│ Toast  │ │ Badge  │ │ Browser  │
│ Pop-up │ │ on Tab │ │ Notify   │
└────────┘ └────────┘ └──────────┘
     │       │          │
     └───────┴──────────┘
             │
             ↓
       ┌──────────┐
       │  ADMIN   │
       │  SEES    │
       └──────────┘
```

---

## ⏱️ Timeline View

```
TIME          EVENT                    STATUS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
10:00 AM  →   Student submits form     [Pending]
              │
              ├─ Notification sent
              │
10:05 AM  →   Admin approves          [Approved]
              │
              ├─ Timer starts (5 min)
              │
10:06 AM  →   Student tries login     [Processing]
              │  ⏳ "Wait 4 minutes"
              │
10:08 AM  →   Student tries again     [Processing]
              │  ⏳ "Wait 2 minutes"
              │
10:10 AM  →   Timer completes         [Active]
              │  ✅ Ready to login
              │
10:11 AM  →   Student logs in         [Success]
              │  🎉 Dashboard loads
```

---

## 🎯 State Diagram

```
                    ┌──────────┐
                    │  START   │
                    └────┬─────┘
                         │
                         ↓
                  ┌─────────────┐
                  │  SUBMITTED  │
                  │  (pending)  │
                  └──┬────────┬─┘
                     │        │
           ┌─────────┘        └─────────┐
           │                            │
           ↓                            ↓
    ┌─────────────┐            ┌─────────────┐
    │  APPROVED   │            │  REJECTED   │
    │             │            │             │
    └──────┬──────┘            └─────────────┘
           │                          │
           ↓                          │
    ┌─────────────┐                  │
    │ PROCESSING  │                  │
    │ (< 5 min)   │                  │
    └──────┬──────┘                  │
           │                          │
           ↓                          │
    ┌─────────────┐                  │
    │   ACTIVE    │                  │
    │ (>= 5 min)  │                  │
    └──────┬──────┘                  │
           │                          │
           ↓                          ↓
    ┌─────────────┐            ┌─────────────┐
    │ LOGGED IN ✅│            │ BLOCKED ❌  │
    └─────────────┘            └─────────────┘
```

---

## 🔄 Auto-Refresh Cycle

```
┌──────────────────────────┐
│   ADMIN DASHBOARD        │
│                          │
│   Initial Load           │
└────────┬─────────────────┘
         │
         │ Start polling
         ↓
    ┌────────────┐
    │ Wait 10s   │
    └─────┬──────┘
          │
          ↓
    ┌──────────────────┐
    │ Fetch new data   │
    └─────┬────────────┘
          │
          ↓
    ┌──────────────────────┐
    │ Compare with old     │
    │                      │
    │ New pending > Old?   │
    └─────┬───────┬────────┘
          │       │
       YES│       │NO
          │       │
          ↓       ↓
    ┌─────────┐  │
    │ Notify! │  │
    └────┬────┘  │
         │       │
         └───┬───┘
             │
             ↓
       ┌──────────┐
       │ Update   │
       │ Display  │
       └────┬─────┘
            │
            └─→ (Loop back to Wait 10s)
```

---

## 💾 Data Flow

```
┌─────────────────────────────────────────────┐
│           DATA STORAGE LAYER                │
├─────────────────────────────────────────────┤
│                                             │
│  mockStorage = {                            │
│    registrations: [                         │
│      {                                      │
│        id: "reg-123",                       │
│        name: "John Doe",                    │
│        registrationNumber: "2021/BIT/001",  │
│        status: "approved",                  │
│        submittedAt: "2025-10-29T10:00:00Z", │
│        approvedAt: "2025-10-29T10:05:00Z",  │
│        email: "john@university.edu"         │
│      }                                      │
│    ]                                        │
│  }                                          │
│                                             │
└─────────────────────────────────────────────┘
                    ↕
         API Request/Response
                    ↕
┌─────────────────────────────────────────────┐
│            FRONTEND STATE                   │
├─────────────────────────────────────────────┤
│                                             │
│  localStorage = {                           │
│    auth_token: "mock-student-...",          │
│    currentUser: {                           │
│      email: "john@university.edu",          │
│      name: "John Doe",                      │
│      userType: "student"                    │
│    }                                        │
│  }                                          │
│                                             │
└─────────────────────────────────────────────┘
```

---

## 🎨 UI State Changes

```
STUDENT VIEW:

┌────────────────────────┐
│ Registration Form      │
│                        │
│ [Name: ___________]    │
│ [Reg #: __________]    │
│ [Submit]               │
└────────┬───────────────┘
         │ Submit
         ↓
┌────────────────────────┐
│ ✅ Success Toast       │
│                        │
│ "Registration          │
│  submitted!"           │
└────────────────────────┘
         │ Wait...
         ↓
┌────────────────────────┐
│ Login Form             │
│                        │
│ [Reg #: __________]    │
│ [Log in]               │
└────────┬───────────────┘
         │ Try login (early)
         ↓
┌────────────────────────┐
│ ⏳ Info Toast          │
│                        │
│ "Account setup...      │
│  Wait 3m 15s"          │
└────────────────────────┘
         │ Wait more...
         ↓
┌────────────────────────┐
│ Login Form             │
│                        │
│ [Reg #: __________]    │
│ [Log in]               │
└────────┬───────────────┘
         │ Login (after 5min)
         ↓
┌────────────────────────┐
│ ✅ Success Toast       │
│                        │
│ "Login successful!"    │
└────────┬───────────────┘
         │
         ↓
┌────────────────────────┐
│ Student Dashboard 🎉   │
│                        │
│ Welcome, John!         │
│                        │
│ - Mentorships          │
│ - Alumni               │
│ - Sessions             │
└────────────────────────┘
```

```
ADMIN VIEW:

┌────────────────────────┐
│ Dashboard              │
│                        │
│ Pending (0)            │
│ Approved (0)           │
└────────────────────────┘
         │ New registration
         ↓
┌────────────────────────┐
│ 🔔 Toast Notification  │
│                        │
│ "New Registration!"    │
└────────────────────────┘
         │
         ↓
┌────────────────────────┐
│ Dashboard              │
│                        │
│ Pending (1) 🔴         │ ← Red badge
│ Approved (0)           │
└────────┬───────────────┘
         │ Click pending
         ↓
┌────────────────────────┐
│ Pending List           │
│                        │
│ ┌────────────────────┐ │
│ │ John Doe           │ │
│ │ 2021/BIT/001       │ │
│ │ [Approve][Reject]  │ │
│ └────────────────────┘ │
└────────┬───────────────┘
         │ Click approve
         ↓
┌────────────────────────┐
│ Approval Modal         │
│                        │
│ Email: [__________]    │
│ [Approve] [Cancel]     │
└────────┬───────────────┘
         │ Confirm
         ↓
┌────────────────────────┐
│ ✅ Success Toast       │
│                        │
│ "Student can login     │
│  in 5 minutes"         │
└────────────────────────┘
         │
         ↓
┌────────────────────────┐
│ Dashboard              │
│                        │
│ Pending (0)            │
│ Approved (1)           │ ← Updated
└────────────────────────┘
```

---

**Complete visual workflow!** 🎨
