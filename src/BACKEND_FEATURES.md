# AlumniConnect Backend Features

This document outlines the backend functionality integrated into the AlumniConnect mentorship platform.

## Overview

The platform uses Supabase for:
- **Authentication**: User signup and login
- **Database**: Key-value store for all data persistence
- **Edge Functions**: Hono-based API server for business logic

## Authentication

### Sign Up
- **Endpoint**: `POST /make-server-67c80d78/auth/signup`
- **Purpose**: Create new student or alumni accounts
- **Fields**: email, password, name, userType (student/alumni), profile (optional)
- **Note**: Email is auto-confirmed since email server is not configured

### Sign In
- Uses Supabase Auth `signInWithPassword`
- Returns access token for authenticated requests
- Tokens are stored in session and used for protected routes

### Sign Out
- Uses Supabase Auth `signOut`
- Clears session and user state

## API Endpoints

### Alumni Management

#### Get All Alumni
- **GET** `/make-server-67c80d78/alumni`
- Returns list of all alumni mentors
- Public endpoint (no auth required)

#### Get Single Alumni
- **GET** `/make-server-67c80d78/alumni/:id`
- Returns specific alumni profile
- Public endpoint

#### Create/Update Alumni Profile
- **POST** `/make-server-67c80d78/alumni`
- Requires authentication
- Creates or updates alumni mentor profile
- Auto-populates user ID from auth token

### Mentorship Requests

#### Create Request
- **POST** `/make-server-67c80d78/mentorship/request`
- Requires authentication
- Fields: alumniId, message
- Automatically links to authenticated student
- Creates indexes for both student and alumni for easy lookup

#### Get User's Requests
- **GET** `/make-server-67c80d78/mentorship/requests`
- Requires authentication
- Returns all mentorship requests for the authenticated user

#### Update Request Status
- **PUT** `/make-server-67c80d78/mentorship/request/:id`
- Requires authentication
- Update status: pending → accepted → active → completed

### Session Scheduling

#### Create Session
- **POST** `/make-server-67c80d78/sessions`
- Requires authentication
- Fields: mentorshipId, title, date, time, duration, meetingLink, notes
- Links session to mentorship relationship

#### Get All Sessions
- **GET** `/make-server-67c80d78/sessions`
- Requires authentication
- Returns all sessions for user's active mentorships

#### Update Session
- **PUT** `/make-server-67c80d78/sessions/:id`
- Requires authentication
- Update session details (time, meeting link, etc.)

#### Delete Session
- **DELETE** `/make-server-67c80d78/sessions/:id`
- Requires authentication
- Remove a scheduled session

### Events

#### Get All Events
- **GET** `/make-server-67c80d78/events`
- Returns all platform events
- Public endpoint

#### Create Event
- **POST** `/make-server-67c80d78/events`
- Requires authentication
- Create networking events, workshops, webinars

### Availability

#### Get User Availability
- **GET** `/make-server-67c80d78/availability/:userId`
- Returns availability slots for a user
- Public endpoint (for scheduling)

#### Set Availability
- **POST** `/make-server-67c80d78/availability`
- Requires authentication
- Set available time slots for mentorship sessions

## Data Structure

### Users
```typescript
{
  id: string,
  email: string,
  name: string,
  userType: 'student' | 'alumni',
  profile: object,
  createdAt: string
}
```

### Alumni Profile
```typescript
{
  id: string,
  name: string,
  avatar: string,
  title: string,
  company: string,
  graduationYear: number,
  major: string,
  expertise: string[],
  bio: string,
  availability: 'Available' | 'Limited' | 'Busy',
  location: string,
  linkedIn?: string
}
```

### Mentorship Request
```typescript
{
  id: string,
  studentId: string,
  alumniId: string,
  message: string,
  status: 'pending' | 'accepted' | 'active' | 'completed',
  requestedAt: string,
  updatedAt?: string
}
```

### Session
```typescript
{
  id: string,
  mentorshipId: string,
  createdBy: string,
  title: string,
  date: string,
  time: string,
  duration: number, // minutes
  meetingLink?: string,
  notes?: string,
  status: 'scheduled' | 'completed' | 'cancelled',
  createdAt: string
}
```

## Frontend Integration

### API Client
- Location: `/utils/supabase/client.ts`
- Provides `apiRequest()` helper function
- Automatically includes auth token when user is signed in
- Handles errors and returns JSON responses

### Auth Hook
- Location: `/hooks/useAuth.ts`
- Provides `user`, `loading`, and `signOut`
- Automatically syncs with Supabase auth state
- Used throughout the app for auth checks

### Components with Backend Integration

1. **App.tsx**
   - Authentication state management
   - Auto-seeds initial data
   - Protected route handling

2. **AlumniDirectory.tsx**
   - Fetches alumni from backend
   - Falls back to mock data if backend unavailable

3. **StudentDashboard.tsx**
   - Fetches user's mentorship requests
   - Displays scheduled sessions
   - Allows scheduling new sessions

4. **AuthDialog.tsx**
   - Sign in and sign up forms
   - Handles authentication flow

5. **ScheduleSessionDialog.tsx**
   - Calendar-based session scheduling
   - Integrates with backend session API

## Security

- Protected routes require valid JWT token
- Service role key is never exposed to frontend
- User can only access their own data
- Alumni profiles are public for discovery
- Session data is linked to mentorships for access control

## Error Handling

- All API calls include try/catch blocks
- User-friendly error messages via toast notifications
- Graceful fallback to mock data when backend unavailable
- Detailed server-side error logging for debugging
