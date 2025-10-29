# AlumniConnect Backend API Specification
## Express.js + MongoDB Atlas

This document provides the complete API specification for the AlumniConnect backend using Express.js and MongoDB Atlas.

---

## Base URL
```
Production: https://your-domain.com/api
Development: http://localhost:3000/api
```

---

## Authentication

### Authentication Method
- **Type**: JWT (JSON Web Tokens)
- **Header**: `Authorization: Bearer <token>`
- **Token Expiry**: 24 hours (configurable)

### Public Endpoints (No Auth Required)
- `POST /auth/signup`
- `POST /auth/login`
- `POST /admin/login`
- `POST /student-login`
- `POST /register-student`
- `GET /health`
- `GET /alumni`
- `GET /alumni/:id`
- `GET /events`

### Protected Endpoints (Auth Required)
All other endpoints require valid JWT token in Authorization header.

---

## API Endpoints

### Health Check

#### `GET /health`
Check if the API is running.

**Response**
```json
{
  "status": "ok",
  "timestamp": "2025-10-29T10:30:00Z"
}
```

---

## Authentication Routes

### User Signup

#### `POST /auth/signup`
Register a new user (student or alumni).

**Request Body**
```json
{
  "email": "user@example.com",
  "password": "securepassword123",
  "name": "John Doe",
  "userType": "student", // or "alumni"
  "profile": {
    "program": "Computer Science",
    "graduationYear": 2024,
    "bio": "Optional bio text"
  }
}
```

**Response** (201 Created)
```json
{
  "success": true,
  "message": "User created successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "userType": "student"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errors**
- `400` - Missing required fields
- `409` - Email already exists

---

### User Login

#### `POST /auth/login`
Login existing user.

**Request Body**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response** (200 OK)
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "userType": "student"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errors**
- `401` - Invalid credentials
- `404` - User not found

---

### Admin Login

#### `POST /admin/login`
Admin authentication with hardcoded credentials.

**Request Body**
```json
{
  "username": "root",
  "password": "110022"
}
```

**Response** (200 OK)
```json
{
  "success": true,
  "message": "Admin authenticated successfully",
  "email": "admin@alumniconnect.edu",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "admin-id",
    "email": "admin@alumniconnect.edu",
    "name": "Administrator",
    "userType": "admin",
    "role": "admin"
  }
}
```

**Errors**
- `401` - Invalid admin credentials

**Notes**
- Admin credentials are hardcoded: username=`root`, password=`110022`
- Creates admin user in database if doesn't exist

---

## Student Registration Routes

### Submit Student Registration

#### `POST /register-student`
Submit a new student registration request (pending admin approval).

**Request Body**
```json
{
  "name": "Jane Smith",
  "registrationNumber": "2021/BIT/001",
  "program": "Bachelor of Information Technology",
  "yearRegistered": 2021,
  "category": "Student", // or "Alumni"
  "gender": "Female"
}
```

**Response** (201 Created)
```json
{
  "success": true,
  "message": "Registration submitted. Please wait for admin approval.",
  "registrationNumber": "2021/BIT/001"
}
```

**Errors**
- `400` - Missing required fields
- `409` - Registration number already exists

---

### Student Login

#### `POST /student-login`
Login with registration number (after admin approval).

**Request Body**
```json
{
  "registrationNumber": "2021/BIT/001"
}
```

**Response** (200 OK)
```json
{
  "approved": true,
  "email": "2021/BIT/001@student.alumniconnect.edu",
  "name": "Jane Smith",
  "category": "Student",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response - Pending Approval** (200 OK)
```json
{
  "approved": false,
  "message": "Registration pending admin approval"
}
```

**Errors**
- `404` - Registration not found

---

## Alumni Routes

### Get All Alumni

#### `GET /alumni`
Retrieve all alumni profiles.

**Query Parameters**
- `program` (optional): Filter by program
- `graduationYear` (optional): Filter by graduation year
- `limit` (optional): Number of results (default: 50)
- `skip` (optional): Skip results for pagination (default: 0)

**Response** (200 OK)
```json
{
  "alumni": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Alumni",
      "email": "john@example.com",
      "program": "Computer Science",
      "graduationYear": 2020,
      "currentPosition": "Software Engineer",
      "company": "Tech Corp",
      "bio": "Passionate about technology...",
      "skills": ["JavaScript", "Python", "React"],
      "mentoringAvailable": true,
      "profileImage": "https://example.com/image.jpg",
      "linkedIn": "https://linkedin.com/in/johndoe",
      "createdAt": "2025-01-15T10:00:00Z",
      "updatedAt": "2025-01-20T14:30:00Z"
    }
  ],
  "total": 1,
  "page": 1,
  "totalPages": 1
}
```

---

### Get Single Alumni

#### `GET /alumni/:id`
Retrieve a specific alumni profile by ID.

**Response** (200 OK)
```json
{
  "alumni": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Alumni",
    "email": "john@example.com",
    "program": "Computer Science",
    "graduationYear": 2020,
    "currentPosition": "Software Engineer",
    "company": "Tech Corp",
    "bio": "Passionate about technology...",
    "skills": ["JavaScript", "Python", "React"],
    "mentoringAvailable": true,
    "profileImage": "https://example.com/image.jpg",
    "linkedIn": "https://linkedin.com/in/johndoe",
    "createdAt": "2025-01-15T10:00:00Z",
    "updatedAt": "2025-01-20T14:30:00Z"
  }
}
```

**Errors**
- `404` - Alumni not found

---

### Create/Update Alumni Profile

#### `POST /alumni`
Create or update alumni profile.

**Authentication**: Optional (if authenticated, uses user's ID; if public, uses provided ID for seeding)

**Request Body**
```json
{
  "name": "John Alumni",
  "email": "john@example.com",
  "program": "Computer Science",
  "graduationYear": 2020,
  "currentPosition": "Software Engineer",
  "company": "Tech Corp",
  "bio": "Passionate about technology...",
  "skills": ["JavaScript", "Python", "React"],
  "mentoringAvailable": true,
  "profileImage": "https://example.com/image.jpg",
  "linkedIn": "https://linkedin.com/in/johndoe"
}
```

**Response** (200 OK)
```json
{
  "success": true,
  "message": "Alumni profile saved successfully",
  "alumni": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Alumni",
    "email": "john@example.com",
    "program": "Computer Science",
    "graduationYear": 2020,
    "currentPosition": "Software Engineer",
    "company": "Tech Corp",
    "bio": "Passionate about technology...",
    "skills": ["JavaScript", "Python", "React"],
    "mentoringAvailable": true,
    "profileImage": "https://example.com/image.jpg",
    "linkedIn": "https://linkedin.com/in/johndoe",
    "updatedAt": "2025-01-20T14:30:00Z"
  }
}
```

---

## Mentorship Routes

### Create Mentorship Request

#### `POST /mentorship/request`
Request mentorship from an alumni.

**Authentication**: Required

**Request Body**
```json
{
  "alumniId": "507f1f77bcf86cd799439011",
  "message": "I would like guidance on web development career path..."
}
```

**Response** (201 Created)
```json
{
  "success": true,
  "message": "Mentorship request sent successfully",
  "request": {
    "id": "507f1f77bcf86cd799439012",
    "studentId": "507f1f77bcf86cd799439013",
    "alumniId": "507f1f77bcf86cd799439011",
    "message": "I would like guidance on web development career path...",
    "status": "pending",
    "requestedAt": "2025-10-29T10:00:00Z"
  }
}
```

**Errors**
- `400` - Missing required fields
- `401` - Unauthorized
- `404` - Alumni not found

---

### Get User's Mentorship Requests

#### `GET /mentorship/requests`
Get all mentorship requests for the authenticated user.

**Authentication**: Required

**Response** (200 OK)
```json
{
  "requests": [
    {
      "id": "507f1f77bcf86cd799439012",
      "studentId": "507f1f77bcf86cd799439013",
      "alumniId": "507f1f77bcf86cd799439011",
      "message": "I would like guidance on web development career path...",
      "status": "pending",
      "requestedAt": "2025-10-29T10:00:00Z"
    }
  ]
}
```

---

### Update Mentorship Request Status

#### `PUT /mentorship/request/:id`
Update the status of a mentorship request (accept/reject).

**Authentication**: Required

**Request Body**
```json
{
  "status": "accepted" // or "rejected"
}
```

**Response** (200 OK)
```json
{
  "success": true,
  "request": {
    "id": "507f1f77bcf86cd799439012",
    "studentId": "507f1f77bcf86cd799439013",
    "alumniId": "507f1f77bcf86cd799439011",
    "message": "I would like guidance on web development career path...",
    "status": "accepted",
    "requestedAt": "2025-10-29T10:00:00Z",
    "updatedAt": "2025-10-29T11:00:00Z"
  }
}
```

**Errors**
- `404` - Request not found
- `401` - Unauthorized

---

## Session/Calendar Routes

### Create Session

#### `POST /sessions`
Schedule a mentorship session.

**Authentication**: Required

**Request Body**
```json
{
  "mentorshipId": "507f1f77bcf86cd799439012",
  "title": "Web Development Career Discussion",
  "date": "2025-11-05",
  "time": "14:00",
  "duration": 60,
  "meetingLink": "https://zoom.us/j/123456789",
  "notes": "Discuss career paths in web development"
}
```

**Response** (201 Created)
```json
{
  "success": true,
  "message": "Session scheduled successfully",
  "session": {
    "id": "507f1f77bcf86cd799439014",
    "mentorshipId": "507f1f77bcf86cd799439012",
    "createdBy": "507f1f77bcf86cd799439013",
    "title": "Web Development Career Discussion",
    "date": "2025-11-05",
    "time": "14:00",
    "duration": 60,
    "meetingLink": "https://zoom.us/j/123456789",
    "notes": "Discuss career paths in web development",
    "status": "scheduled",
    "createdAt": "2025-10-29T10:00:00Z"
  }
}
```

**Errors**
- `400` - Missing required fields
- `401` - Unauthorized

---

### Get User's Sessions

#### `GET /sessions`
Get all sessions for the authenticated user.

**Authentication**: Required

**Response** (200 OK)
```json
{
  "sessions": [
    {
      "id": "507f1f77bcf86cd799439014",
      "mentorshipId": "507f1f77bcf86cd799439012",
      "createdBy": "507f1f77bcf86cd799439013",
      "title": "Web Development Career Discussion",
      "date": "2025-11-05",
      "time": "14:00",
      "duration": 60,
      "meetingLink": "https://zoom.us/j/123456789",
      "notes": "Discuss career paths in web development",
      "status": "scheduled",
      "createdAt": "2025-10-29T10:00:00Z"
    }
  ]
}
```

---

### Update Session

#### `PUT /sessions/:id`
Update a session's details.

**Authentication**: Required

**Request Body**
```json
{
  "date": "2025-11-06",
  "time": "15:00",
  "status": "rescheduled"
}
```

**Response** (200 OK)
```json
{
  "success": true,
  "session": {
    "id": "507f1f77bcf86cd799439014",
    "mentorshipId": "507f1f77bcf86cd799439012",
    "createdBy": "507f1f77bcf86cd799439013",
    "title": "Web Development Career Discussion",
    "date": "2025-11-06",
    "time": "15:00",
    "duration": 60,
    "meetingLink": "https://zoom.us/j/123456789",
    "notes": "Discuss career paths in web development",
    "status": "rescheduled",
    "updatedAt": "2025-10-29T12:00:00Z"
  }
}
```

**Errors**
- `404` - Session not found
- `401` - Unauthorized

---

### Delete Session

#### `DELETE /sessions/:id`
Delete a scheduled session.

**Authentication**: Required

**Response** (200 OK)
```json
{
  "success": true,
  "message": "Session deleted successfully"
}
```

**Errors**
- `404` - Session not found
- `401` - Unauthorized

---

## Events Routes

### Get All Events

#### `GET /events`
Retrieve all upcoming events.

**Response** (200 OK)
```json
{
  "events": [
    {
      "id": "507f1f77bcf86cd799439015",
      "title": "Alumni Networking Night",
      "description": "Connect with alumni across all programs",
      "date": "2025-11-15",
      "time": "18:00",
      "location": "Main Campus Hall",
      "organizer": "Alumni Association",
      "registrationLink": "https://example.com/register",
      "imageUrl": "https://example.com/event.jpg",
      "createdAt": "2025-10-29T10:00:00Z"
    }
  ]
}
```

---

### Create Event

#### `POST /events`
Create a new event.

**Authentication**: Required

**Request Body**
```json
{
  "title": "Alumni Networking Night",
  "description": "Connect with alumni across all programs",
  "date": "2025-11-15",
  "time": "18:00",
  "location": "Main Campus Hall",
  "organizer": "Alumni Association",
  "registrationLink": "https://example.com/register",
  "imageUrl": "https://example.com/event.jpg"
}
```

**Response** (201 Created)
```json
{
  "success": true,
  "event": {
    "id": "507f1f77bcf86cd799439015",
    "title": "Alumni Networking Night",
    "description": "Connect with alumni across all programs",
    "date": "2025-11-15",
    "time": "18:00",
    "location": "Main Campus Hall",
    "organizer": "Alumni Association",
    "registrationLink": "https://example.com/register",
    "imageUrl": "https://example.com/event.jpg",
    "createdAt": "2025-10-29T10:00:00Z"
  }
}
```

---

## Availability Routes

### Get User Availability

#### `GET /availability/:userId`
Get availability slots for a specific user.

**Response** (200 OK)
```json
{
  "availability": [
    {
      "dayOfWeek": "Monday",
      "startTime": "14:00",
      "endTime": "17:00"
    },
    {
      "dayOfWeek": "Wednesday",
      "startTime": "10:00",
      "endTime": "12:00"
    }
  ]
}
```

---

### Set User Availability

#### `POST /availability`
Set availability slots for the authenticated user.

**Authentication**: Required

**Request Body**
```json
{
  "slots": [
    {
      "dayOfWeek": "Monday",
      "startTime": "14:00",
      "endTime": "17:00"
    },
    {
      "dayOfWeek": "Wednesday",
      "startTime": "10:00",
      "endTime": "12:00"
    }
  ]
}
```

**Response** (200 OK)
```json
{
  "success": true,
  "message": "Availability updated successfully",
  "availability": [
    {
      "dayOfWeek": "Monday",
      "startTime": "14:00",
      "endTime": "17:00"
    },
    {
      "dayOfWeek": "Wednesday",
      "startTime": "10:00",
      "endTime": "12:00"
    }
  ]
}
```

---

## Admin Routes

### Get All Registrations

#### `GET /admin/registrations`
Get all student registration requests.

**Authentication**: Required (Admin only)

**Response** (200 OK)
```json
{
  "registrations": [
    {
      "name": "Jane Smith",
      "registrationNumber": "2021/BIT/001",
      "program": "Bachelor of Information Technology",
      "yearRegistered": 2021,
      "category": "Student",
      "gender": "Female",
      "status": "pending",
      "submittedAt": "2025-10-29T09:00:00Z"
    }
  ]
}
```

---

### Approve Registration

#### `POST /admin/approve-registration`
Approve a student registration and create their account.

**Authentication**: Required (Admin only)

**Request Body**
```json
{
  "registrationNumber": "2021/BIT/001",
  "email": "jane.smith@student.alumniconnect.edu"
}
```

**Response** (200 OK)
```json
{
  "success": true,
  "message": "Registration approved successfully",
  "user": {
    "id": "507f1f77bcf86cd799439016",
    "email": "jane.smith@student.alumniconnect.edu",
    "name": "Jane Smith",
    "registrationNumber": "2021/BIT/001"
  }
}
```

**Errors**
- `404` - Registration not found
- `401` - Unauthorized

---

### Reject Registration

#### `POST /admin/reject-registration`
Reject a student registration request.

**Authentication**: Required (Admin only)

**Request Body**
```json
{
  "registrationNumber": "2021/BIT/001"
}
```

**Response** (200 OK)
```json
{
  "success": true,
  "message": "Registration rejected successfully"
}
```

**Errors**
- `404` - Registration not found
- `401` - Unauthorized

---

## Error Responses

All error responses follow this format:

```json
{
  "error": "Error message description",
  "code": "ERROR_CODE",
  "timestamp": "2025-10-29T10:00:00Z"
}
```

### Common HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate resource)
- `500` - Internal Server Error

---

## Rate Limiting

- **Default**: 100 requests per 15 minutes per IP
- **Authentication endpoints**: 5 requests per 15 minutes per IP
- **Admin endpoints**: 200 requests per 15 minutes per IP

**Rate Limit Headers**
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1635512400
```

---

## CORS Configuration

```javascript
{
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}
```

---

## WebSocket Events (Optional)

For real-time features, implement Socket.IO:

### Events to Emit
- `mentorship:request:new` - New mentorship request received
- `mentorship:request:updated` - Request status changed
- `session:created` - New session scheduled
- `session:updated` - Session details changed
- `session:reminder` - Session starting soon

### Events to Listen
- `user:online` - User came online
- `user:offline` - User went offline
