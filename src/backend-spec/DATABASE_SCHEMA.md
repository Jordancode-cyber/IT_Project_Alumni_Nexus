# MongoDB Database Schema
## AlumniConnect Collections

This document defines all MongoDB collections and their schemas for the AlumniConnect application.

---

## Collections Overview

1. **users** - All user accounts (students, alumni, admin)
2. **registrations** - Student registration requests
3. **alumni_profiles** - Extended alumni profile information
4. **mentorship_requests** - Mentorship connection requests
5. **sessions** - Scheduled mentorship sessions
6. **events** - Alumni events and activities
7. **availability** - User availability schedules
8. **refresh_tokens** - JWT refresh tokens for authentication

---

## 1. Users Collection

**Collection Name**: `users`

Stores all user accounts including students, alumni, and administrators.

### Schema

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439011"),
  email: String,              // Required, unique, indexed
  password: String,           // Hashed using bcrypt (required)
  name: String,               // Required
  userType: String,           // Required: 'student' | 'alumni' | 'admin'
  role: String,               // Optional: 'admin' for admin users
  registrationNumber: String, // Optional: For students
  profile: {
    program: String,
    graduationYear: Number,
    bio: String,
    profileImage: String,
    phoneNumber: String,
    linkedIn: String,
    github: String,
    twitter: String
  },
  isEmailVerified: Boolean,   // Default: false
  isActive: Boolean,          // Default: true
  lastLogin: Date,
  createdAt: Date,            // Auto-generated
  updatedAt: Date             // Auto-updated
}
```

### Indexes

```javascript
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ registrationNumber: 1 }, { sparse: true });
db.users.createIndex({ userType: 1 });
db.users.createIndex({ "profile.graduationYear": 1 });
```

### Example Document

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "email": "john.doe@alumniconnect.edu",
  "password": "$2b$10$rKz8vJ7QHG.abcdef...",
  "name": "John Doe",
  "userType": "student",
  "registrationNumber": "2021/BIT/001",
  "profile": {
    "program": "Bachelor of Information Technology",
    "graduationYear": 2024,
    "bio": "Passionate about software engineering",
    "profileImage": "https://example.com/profiles/john.jpg",
    "phoneNumber": "+256700000000",
    "linkedIn": "https://linkedin.com/in/johndoe"
  },
  "isEmailVerified": true,
  "isActive": true,
  "lastLogin": "2025-10-29T10:30:00Z",
  "createdAt": "2025-01-15T08:00:00Z",
  "updatedAt": "2025-10-29T10:30:00Z"
}
```

---

## 2. Registrations Collection

**Collection Name**: `registrations`

Stores student registration requests pending admin approval.

### Schema

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439012"),
  name: String,                 // Required
  registrationNumber: String,   // Required, unique, indexed
  program: String,              // Required
  yearRegistered: Number,       // Required
  category: String,             // Required: 'Student' | 'Alumni'
  gender: String,               // Required: 'Male' | 'Female' | 'Other'
  status: String,               // Required: 'pending' | 'approved' | 'rejected'
  email: String,                // Set when approved
  approvedBy: ObjectId,         // Reference to admin user who approved
  approvedAt: Date,
  rejectedBy: ObjectId,         // Reference to admin user who rejected
  rejectedAt: Date,
  rejectionReason: String,
  submittedAt: Date,            // Auto-generated
  updatedAt: Date
}
```

### Indexes

```javascript
db.registrations.createIndex({ registrationNumber: 1 }, { unique: true });
db.registrations.createIndex({ status: 1 });
db.registrations.createIndex({ submittedAt: -1 });
```

### Example Document

```json
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "Jane Smith",
  "registrationNumber": "2021/BIT/002",
  "program": "Bachelor of Information Technology",
  "yearRegistered": 2021,
  "category": "Student",
  "gender": "Female",
  "status": "pending",
  "submittedAt": "2025-10-29T09:00:00Z",
  "updatedAt": "2025-10-29T09:00:00Z"
}
```

---

## 3. Alumni Profiles Collection

**Collection Name**: `alumni_profiles`

Extended profile information specifically for alumni users.

### Schema

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439013"),
  userId: ObjectId,             // Required, reference to users._id, indexed
  currentPosition: String,
  company: String,
  companyWebsite: String,
  location: String,
  industry: String,
  skills: [String],             // Array of skill names
  mentoringAvailable: Boolean,  // Default: false
  mentoringAreas: [String],     // Areas willing to mentor in
  achievements: [{
    title: String,
    description: String,
    date: Date
  }],
  experience: [{
    title: String,
    company: String,
    location: String,
    startDate: Date,
    endDate: Date,              // null if current
    description: String,
    isCurrent: Boolean
  }],
  education: [{
    degree: String,
    institution: String,
    fieldOfStudy: String,
    startYear: Number,
    endYear: Number,
    description: String
  }],
  socialLinks: {
    linkedIn: String,
    twitter: String,
    github: String,
    portfolio: String,
    other: String
  },
  visibility: {
    showEmail: Boolean,         // Default: false
    showPhone: Boolean,         // Default: false
    showLinkedIn: Boolean       // Default: true
  },
  totalMentees: Number,         // Default: 0
  averageRating: Number,        // Default: 0
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
db.alumni_profiles.createIndex({ userId: 1 }, { unique: true });
db.alumni_profiles.createIndex({ mentoringAvailable: 1 });
db.alumni_profiles.createIndex({ skills: 1 });
db.alumni_profiles.createIndex({ company: 1 });
db.alumni_profiles.createIndex({ industry: 1 });
```

### Example Document

```json
{
  "_id": "507f1f77bcf86cd799439013",
  "userId": "507f1f77bcf86cd799439011",
  "currentPosition": "Senior Software Engineer",
  "company": "Tech Corp",
  "companyWebsite": "https://techcorp.com",
  "location": "Kampala, Uganda",
  "industry": "Technology",
  "skills": ["JavaScript", "React", "Node.js", "MongoDB", "AWS"],
  "mentoringAvailable": true,
  "mentoringAreas": ["Web Development", "Career Guidance", "Technical Interviews"],
  "achievements": [
    {
      "title": "Best Employee Award 2024",
      "description": "Recognized for outstanding contributions",
      "date": "2024-12-01T00:00:00Z"
    }
  ],
  "experience": [
    {
      "title": "Senior Software Engineer",
      "company": "Tech Corp",
      "location": "Kampala, Uganda",
      "startDate": "2022-01-01T00:00:00Z",
      "endDate": null,
      "description": "Leading frontend development team",
      "isCurrent": true
    }
  ],
  "socialLinks": {
    "linkedIn": "https://linkedin.com/in/johndoe",
    "github": "https://github.com/johndoe",
    "portfolio": "https://johndoe.dev"
  },
  "visibility": {
    "showEmail": true,
    "showPhone": false,
    "showLinkedIn": true
  },
  "totalMentees": 5,
  "averageRating": 4.8,
  "createdAt": "2025-01-15T08:00:00Z",
  "updatedAt": "2025-10-29T10:00:00Z"
}
```

---

## 4. Mentorship Requests Collection

**Collection Name**: `mentorship_requests`

Tracks mentorship connection requests between students and alumni.

### Schema

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439014"),
  studentId: ObjectId,          // Required, reference to users._id
  alumniId: ObjectId,           // Required, reference to users._id
  message: String,              // Required, student's request message
  status: String,               // Required: 'pending' | 'accepted' | 'rejected' | 'active' | 'completed' | 'cancelled'
  responseMessage: String,      // Alumni's response
  requestedAt: Date,            // Auto-generated
  respondedAt: Date,
  completedAt: Date,
  rating: Number,               // 1-5, set when completed
  feedback: String,             // Student feedback after completion
  updatedAt: Date
}
```

### Indexes

```javascript
db.mentorship_requests.createIndex({ studentId: 1, status: 1 });
db.mentorship_requests.createIndex({ alumniId: 1, status: 1 });
db.mentorship_requests.createIndex({ status: 1 });
db.mentorship_requests.createIndex({ requestedAt: -1 });
```

### Example Document

```json
{
  "_id": "507f1f77bcf86cd799439014",
  "studentId": "507f1f77bcf86cd799439015",
  "alumniId": "507f1f77bcf86cd799439011",
  "message": "I would like guidance on web development career path and interview preparation.",
  "status": "accepted",
  "responseMessage": "I'd be happy to help! Let's schedule our first session.",
  "requestedAt": "2025-10-29T10:00:00Z",
  "respondedAt": "2025-10-29T12:00:00Z",
  "updatedAt": "2025-10-29T12:00:00Z"
}
```

---

## 5. Sessions Collection

**Collection Name**: `sessions`

Scheduled mentorship sessions and meetings.

### Schema

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439016"),
  mentorshipId: ObjectId,       // Required, reference to mentorship_requests._id
  createdBy: ObjectId,          // Required, reference to users._id
  studentId: ObjectId,          // Required, reference to users._id
  alumniId: ObjectId,           // Required, reference to users._id
  title: String,                // Required
  description: String,
  date: String,                 // Required, format: YYYY-MM-DD
  time: String,                 // Required, format: HH:MM
  duration: Number,             // Required, in minutes
  meetingLink: String,          // Zoom, Google Meet, etc.
  location: String,             // For in-person meetings
  agenda: [String],             // Array of agenda items
  notes: String,
  status: String,               // Required: 'scheduled' | 'rescheduled' | 'completed' | 'cancelled' | 'no-show'
  reminderSent: Boolean,        // Default: false
  feedback: {
    rating: Number,             // 1-5
    comment: String,
    submittedBy: ObjectId,      // Reference to users._id
    submittedAt: Date
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
db.sessions.createIndex({ mentorshipId: 1 });
db.sessions.createIndex({ studentId: 1, date: 1 });
db.sessions.createIndex({ alumniId: 1, date: 1 });
db.sessions.createIndex({ date: 1, time: 1 });
db.sessions.createIndex({ status: 1 });
```

### Example Document

```json
{
  "_id": "507f1f77bcf86cd799439016",
  "mentorshipId": "507f1f77bcf86cd799439014",
  "createdBy": "507f1f77bcf86cd799439011",
  "studentId": "507f1f77bcf86cd799439015",
  "alumniId": "507f1f77bcf86cd799439011",
  "title": "Web Development Career Discussion",
  "description": "Discussion about career paths in web development",
  "date": "2025-11-05",
  "time": "14:00",
  "duration": 60,
  "meetingLink": "https://zoom.us/j/123456789",
  "agenda": [
    "Introduction and background",
    "Career path discussion",
    "Technical skills assessment",
    "Next steps planning"
  ],
  "notes": "First mentorship session",
  "status": "scheduled",
  "reminderSent": false,
  "createdAt": "2025-10-29T10:00:00Z",
  "updatedAt": "2025-10-29T10:00:00Z"
}
```

---

## 6. Events Collection

**Collection Name**: `events`

Alumni events, networking sessions, and activities.

### Schema

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439017"),
  title: String,                // Required
  description: String,          // Required
  organizer: String,            // Required
  date: String,                 // Required, format: YYYY-MM-DD
  time: String,                 // Required, format: HH:MM
  endTime: String,              // format: HH:MM
  location: String,
  venue: String,
  isVirtual: Boolean,           // Default: false
  meetingLink: String,          // For virtual events
  imageUrl: String,
  category: String,             // 'Networking' | 'Workshop' | 'Seminar' | 'Social' | 'Career Fair'
  maxAttendees: Number,
  registrationRequired: Boolean, // Default: false
  registrationLink: String,
  registrationDeadline: Date,
  attendees: [{
    userId: ObjectId,           // Reference to users._id
    registeredAt: Date,
    checkedIn: Boolean,
    checkedInAt: Date
  }],
  tags: [String],
  status: String,               // 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
  createdBy: ObjectId,          // Reference to users._id
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
db.events.createIndex({ date: 1, time: 1 });
db.events.createIndex({ status: 1 });
db.events.createIndex({ category: 1 });
db.events.createIndex({ tags: 1 });
db.events.createIndex({ createdAt: -1 });
```

### Example Document

```json
{
  "_id": "507f1f77bcf86cd799439017",
  "title": "Alumni Networking Night 2025",
  "description": "Connect with alumni across all programs and build your professional network.",
  "organizer": "Alumni Association",
  "date": "2025-11-15",
  "time": "18:00",
  "endTime": "21:00",
  "location": "Main Campus Hall",
  "venue": "Uganda Christian University",
  "isVirtual": false,
  "imageUrl": "https://example.com/events/networking-2025.jpg",
  "category": "Networking",
  "maxAttendees": 200,
  "registrationRequired": true,
  "registrationLink": "https://example.com/register/networking-2025",
  "registrationDeadline": "2025-11-10T23:59:59Z",
  "attendees": [
    {
      "userId": "507f1f77bcf86cd799439011",
      "registeredAt": "2025-10-29T10:00:00Z",
      "checkedIn": false
    }
  ],
  "tags": ["networking", "career", "professional-development"],
  "status": "upcoming",
  "createdBy": "507f1f77bcf86cd799439018",
  "createdAt": "2025-10-01T08:00:00Z",
  "updatedAt": "2025-10-29T10:00:00Z"
}
```

---

## 7. Availability Collection

**Collection Name**: `availability`

User availability schedules for mentorship sessions.

### Schema

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439018"),
  userId: ObjectId,             // Required, reference to users._id, indexed
  timezone: String,             // Default: 'Africa/Kampala'
  slots: [{
    dayOfWeek: String,          // Required: 'Monday' | 'Tuesday' | ... | 'Sunday'
    startTime: String,          // Required, format: HH:MM
    endTime: String,            // Required, format: HH:MM
    isActive: Boolean           // Default: true
  }],
  exceptions: [{                // One-time unavailability
    date: String,               // format: YYYY-MM-DD
    reason: String
  }],
  updatedAt: Date
}
```

### Indexes

```javascript
db.availability.createIndex({ userId: 1 }, { unique: true });
```

### Example Document

```json
{
  "_id": "507f1f77bcf86cd799439018",
  "userId": "507f1f77bcf86cd799439011",
  "timezone": "Africa/Kampala",
  "slots": [
    {
      "dayOfWeek": "Monday",
      "startTime": "14:00",
      "endTime": "17:00",
      "isActive": true
    },
    {
      "dayOfWeek": "Wednesday",
      "startTime": "10:00",
      "endTime": "12:00",
      "isActive": true
    },
    {
      "dayOfWeek": "Friday",
      "startTime": "15:00",
      "endTime": "18:00",
      "isActive": true
    }
  ],
  "exceptions": [
    {
      "date": "2025-11-01",
      "reason": "Public Holiday"
    }
  ],
  "updatedAt": "2025-10-29T10:00:00Z"
}
```

---

## 8. Refresh Tokens Collection

**Collection Name**: `refresh_tokens`

JWT refresh tokens for authentication.

### Schema

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439019"),
  userId: ObjectId,             // Required, reference to users._id
  token: String,                // Required, hashed refresh token
  userAgent: String,
  ipAddress: String,
  expiresAt: Date,              // Required
  createdAt: Date,
  revokedAt: Date,
  isRevoked: Boolean            // Default: false
}
```

### Indexes

```javascript
db.refresh_tokens.createIndex({ userId: 1 });
db.refresh_tokens.createIndex({ token: 1 }, { unique: true });
db.refresh_tokens.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL index
```

### Example Document

```json
{
  "_id": "507f1f77bcf86cd799439019",
  "userId": "507f1f77bcf86cd799439011",
  "token": "$2b$10$hashed_refresh_token...",
  "userAgent": "Mozilla/5.0...",
  "ipAddress": "192.168.1.1",
  "expiresAt": "2025-11-29T10:00:00Z",
  "createdAt": "2025-10-29T10:00:00Z",
  "isRevoked": false
}
```

---

## Additional Collections (Optional)

### Notifications Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,             // Recipient
  type: String,                 // 'mentorship_request' | 'session_reminder' | 'event_update'
  title: String,
  message: String,
  data: Object,                 // Additional data (e.g., requestId, sessionId)
  isRead: Boolean,              // Default: false
  readAt: Date,
  createdAt: Date
}
```

### Messages Collection (for chat feature)

```javascript
{
  _id: ObjectId,
  mentorshipId: ObjectId,
  senderId: ObjectId,
  recipientId: ObjectId,
  message: String,
  attachments: [{
    filename: String,
    url: String,
    type: String
  }],
  isRead: Boolean,
  readAt: Date,
  createdAt: Date
}
```

---

## Data Validation Rules

### Email Validation
```javascript
/^[^\s@]+@[^\s@]+\.[^\s@]+$/
```

### Registration Number Format
```javascript
/^\d{4}\/[A-Z]{2,4}\/\d{3}$/
// Example: 2021/BIT/001
```

### Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

### Date Format
- ISO 8601: `YYYY-MM-DDTHH:mm:ssZ`
- Date only: `YYYY-MM-DD`
- Time only: `HH:MM` (24-hour format)

---

## Seeding Data Script

Use the following structure for initial data seeding:

```javascript
// Default Admin User
{
  email: "admin@alumniconnect.edu",
  password: "$2b$10$hashed_password", // Hash of "110022"
  name: "Administrator",
  userType: "admin",
  role: "admin",
  isEmailVerified: true,
  isActive: true
}

// Sample Alumni
{
  email: "john.alumni@example.com",
  password: "$2b$10$hashed_password",
  name: "John Alumni",
  userType: "alumni",
  profile: {
    program: "Computer Science",
    graduationYear: 2020
  },
  isEmailVerified: true,
  isActive: true
}

// Sample Student
{
  email: "jane.student@alumniconnect.edu",
  password: "$2b$10$hashed_password",
  name: "Jane Student",
  userType: "student",
  registrationNumber: "2021/BIT/001",
  profile: {
    program: "Bachelor of Information Technology",
    graduationYear: 2024
  },
  isEmailVerified: true,
  isActive: true
}
```
