# Test Credentials

## For Testing the Application

Since the app is now connected to Supabase backend, you'll need to create an account to test the full functionality.

### Admin Credentials

For administrative access to the system:

- **Username:** root
- **Password:** 110022
- **Access:** Click "Admin Access" on the sign-in selector

⚠️ **Note:** Keep these credentials secure and change them in production environments.

### Quick Start

1. **Create a Student Account:**
   - Click "Sign In" button
   - Go to "Sign Up" tab
   - Enter:
     - Name: Your Name
     - Email: student@test.com (or any email)
     - Password: password123 (or any password - min 6 characters)
     - Select: Student
   - Click "Create Account"

2. **Create an Alumni Account (optional):**
   - Sign out
   - Create another account with:
     - Select: Alumni
     - This will add you as a mentor in the system

3. **Admin Access:**
   - Click "Sign In" button
   - Select "Admin Access"
   - Use the credentials above to access the admin dashboard

### What Works Without Authentication

- ✅ Browse Home Page
- ✅ View Alumni Directory
- ✅ Search and filter mentors
- ✅ View mentor profiles

### What Requires Authentication

- 🔒 Request mentorship
- 🔒 Access student dashboard
- 🔒 View your mentorship requests
- 🔒 Schedule sessions
- 🔒 View calendar

### Testing Tips

1. **Browse Alumni:** The mock data will be automatically seeded when you first load the app
2. **Request Mentorship:** Sign up as a student, browse the directory, and click "Request Mentorship"
3. **Schedule Sessions:** From your dashboard, you can schedule sessions with active mentorships
4. **Calendar:** View all your scheduled sessions in the Calendar view

### Known Behaviors

- The app uses Supabase Auth, so email verification is auto-confirmed (no email server configured)
- Mock alumni profiles are automatically created on first load
- All data persists in the Supabase backend
- You can sign out and back in - your data will be preserved

### Troubleshooting

If you see authentication errors:
1. Make sure you're using a valid email format
2. Password must be at least 6 characters
3. Try signing out and back in
4. Check browser console for detailed error messages

The Dialog ref warning in the console is a known Radix UI issue and doesn't affect functionality.
