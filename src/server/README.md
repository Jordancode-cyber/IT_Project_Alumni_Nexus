# AlumniConnect Backend Server

Express.js + MongoDB backend for AlumniConnect application.

## Quick Start

```bash
# Install dependencies
npm install

# Make sure MongoDB is running
# Local: mongod
# Or use MongoDB Atlas connection string in .env

# Seed the database
npm run seed

# Start the server
npm start

# Or for development with auto-reload
npm run dev
```

## Server will run on: http://localhost:5001

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/alumniconnect
JWT_SECRET=your_secret_key
ADMIN_USERNAME=root
ADMIN_PASSWORD=110022
```

## Project Structure

```
server/
├── config/
│   └── database.js          # MongoDB connection
├── models/
│   ├── Admin.js             # Admin user model
│   ├── Alumni.js            # Alumni profile model
│   ├── Event.js             # Event model
│   ├── Registration.js      # Registration model
│   ├── MentorshipRequest.js # Mentorship request model
│   └── Session.js           # Session model
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── registrations.js     # Registration routes
│   ├── alumni.js            # Alumni routes
│   ├── events.js            # Event routes
│   └── mentorships.js       # Mentorship & session routes
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── scripts/
│   └── seed.js              # Database seeding script
├── server.js                # Main entry point
└── package.json
```

## API Endpoints

See `/backend-spec/API_SPECIFICATION.md` for complete documentation.

### Authentication
- `POST /api/admin-login` - Admin login
- `POST /api/student-login` - Student/Alumni login

### Registrations
- `POST /api/register-student` - Submit registration
- `GET /api/admin/registrations` - Get all registrations (Admin)
- `POST /api/admin/approve-registration` - Approve registration (Admin)
- `POST /api/admin/reject-registration` - Reject registration (Admin)

### Alumni
- `GET /api/alumni` - Get all alumni
- `GET /api/alumni/:id` - Get single alumni

### Events
- `GET /api/events` - Get all events
- `POST /api/admin/events` - Create event (Admin)

### Mentorship
- `POST /api/mentorship-requests` - Submit mentorship request
- `POST /api/sessions` - Schedule session

## Database Schema

See `/backend-spec/DATABASE_SCHEMA.md` for complete schema documentation.

## Testing

```bash
# Check server health
curl http://localhost:5001/health

# Test admin login
curl -X POST http://localhost:5001/api/admin-login \
  -H "Content-Type: application/json" \
  -d '{"username":"root","password":"110022"}'
```

## Deployment

See `/BACKEND_SETUP.md` for production deployment instructions.
