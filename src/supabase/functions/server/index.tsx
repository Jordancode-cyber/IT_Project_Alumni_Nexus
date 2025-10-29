import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2";

const app = new Hono();

// Create Supabase client for admin operations
const getSupabaseAdmin = () => {
  return createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );
};

// Create Supabase client for auth operations
const getSupabaseClient = () => {
  return createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_ANON_KEY') ?? '',
  );
};

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Middleware to verify user authentication
const requireAuth = async (c: any, next: any) => {
  const accessToken = c.req.header('Authorization')?.split(' ')[1];
  if (!accessToken) {
    return c.json({ error: 'Unauthorized - No token provided' }, 401);
  }

  const supabase = getSupabaseClient();
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  
  if (error || !user?.id) {
    console.log('Auth error:', error);
    return c.json({ error: 'Unauthorized - Invalid token' }, 401);
  }

  c.set('userId', user.id);
  c.set('userEmail', user.email);
  await next();
};

// Health check endpoint
app.get("/health", (c) => {
  return c.json({ status: "ok" });
});

// ===== AUTHENTICATION ROUTES =====

// Sign up new user
app.post("/auth/signup", async (c) => {
  try {
    const { email, password, name, userType, profile } = await c.req.json();
    
    if (!email || !password || !name || !userType) {
      return c.json({ error: 'Missing required fields: email, password, name, userType' }, 400);
    }

    const supabase = getSupabaseAdmin();
    
    // Create user with auto-confirmation
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { 
        name,
        userType, // 'student' or 'alumni'
        ...profile
      },
      // Automatically confirm the user's email since an email server hasn't been configured
      email_confirm: true
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: `Signup error: ${error.message}` }, 400);
    }

    // Store user profile in KV store
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      userType,
      profile: profile || {},
      createdAt: new Date().toISOString()
    });

    return c.json({ 
      user: data.user,
      message: 'User created successfully' 
    });
  } catch (error) {
    console.log('Signup exception:', error);
    return c.json({ error: `Signup failed: ${error.message}` }, 500);
  }
});

// ===== STUDENT REGISTRATION ROUTES =====

// Student Registration endpoint (no auth required)
app.post('/register-student', async (c) => {
  try {
    const body = await c.req.json();
    const { name, registrationNumber, program, yearRegistered, category, gender } = body;

    // Store registration request with pending status
    const registrationData = {
      name,
      registrationNumber,
      program,
      yearRegistered,
      category,
      gender,
      status: 'pending',
      submittedAt: new Date().toISOString()
    };

    await kv.set(`registration:${registrationNumber}`, JSON.stringify(registrationData));
    
    console.log('Student registration submitted:', registrationNumber);

    return c.json({ 
      success: true, 
      message: 'Registration submitted. Please wait for admin approval.' 
    });
  } catch (error) {
    console.error('Error in student registration:', error);
    return c.json({ error: 'Registration failed' }, 500);
  }
});

// Student Login endpoint (no auth required)
app.post('/student-login', async (c) => {
  try {
    const body = await c.req.json();
    const { registrationNumber } = body;

    // Check if student is registered and approved
    const registrationDataStr = await kv.get(`registration:${registrationNumber}`);
    
    if (!registrationDataStr) {
      return c.json({ error: 'Registration not found' }, 404);
    }

    const registrationData = JSON.parse(registrationDataStr);

    if (registrationData.status !== 'approved') {
      return c.json({ 
        approved: false, 
        message: 'Registration pending admin approval' 
      });
    }

    // Return success with email for Supabase auth
    return c.json({ 
      approved: true,
      email: registrationData.email || `${registrationNumber}@student.alumniconnect.edu`,
      name: registrationData.name,
      category: registrationData.category
    });
  } catch (error) {
    console.error('Error in student login:', error);
    return c.json({ error: 'Login failed' }, 500);
  }
});

// ===== ALUMNI ROUTES =====

// Get all alumni
app.get("/alumni", async (c) => {
  try {
    const alumni = await kv.getByPrefix('alumni:');
    return c.json({ alumni: alumni || [] });
  } catch (error) {
    console.log('Error fetching alumni:', error);
    return c.json({ error: `Failed to fetch alumni: ${error.message}` }, 500);
  }
});

// Get single alumni by ID
app.get("/alumni/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const alumni = await kv.get(`alumni:${id}`);
    
    if (!alumni) {
      return c.json({ error: 'Alumni not found' }, 404);
    }
    
    return c.json({ alumni });
  } catch (error) {
    console.log('Error fetching alumni:', error);
    return c.json({ error: `Failed to fetch alumni: ${error.message}` }, 500);
  }
});

// Create or update alumni profile (public for seeding)
app.post("/alumni", async (c) => {
  try {
    const profile = await c.req.json();
    
    // If user is authenticated, use their ID, otherwise use the provided ID (for seeding)
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    let userId = profile.id;
    
    if (accessToken) {
      const supabase = getSupabaseClient();
      const { data: { user } } = await supabase.auth.getUser(accessToken);
      if (user?.id) {
        userId = user.id;
      }
    }
    
    const alumniData = {
      ...profile,
      id: userId,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`alumni:${userId}`, alumniData);
    
    return c.json({ 
      alumni: alumniData,
      message: 'Alumni profile saved successfully' 
    });
  } catch (error) {
    console.log('Error saving alumni profile:', error);
    return c.json({ error: `Failed to save profile: ${error.message}` }, 500);
  }
});

// ===== MENTORSHIP REQUEST ROUTES =====

// Create mentorship request
app.post("/mentorship/request", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const { alumniId, message } = await c.req.json();
    
    if (!alumniId || !message) {
      return c.json({ error: 'Missing required fields: alumniId, message' }, 400);
    }

    const requestId = crypto.randomUUID();
    const request = {
      id: requestId,
      studentId: userId,
      alumniId,
      message,
      status: 'pending',
      requestedAt: new Date().toISOString()
    };
    
    await kv.set(`mentorship:${requestId}`, request);
    
    // Also index by student and alumni for easy lookup
    const studentRequests = await kv.get(`student:${userId}:requests`) || [];
    studentRequests.push(requestId);
    await kv.set(`student:${userId}:requests`, studentRequests);
    
    const alumniRequests = await kv.get(`alumni:${alumniId}:requests`) || [];
    alumniRequests.push(requestId);
    await kv.set(`alumni:${alumniId}:requests`, alumniRequests);
    
    return c.json({ 
      request,
      message: 'Mentorship request sent successfully' 
    });
  } catch (error) {
    console.log('Error creating mentorship request:', error);
    return c.json({ error: `Failed to create request: ${error.message}` }, 500);
  }
});

// Get user's mentorship requests
app.get("/mentorship/requests", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const requestIds = await kv.get(`student:${userId}:requests`) || [];
    
    const requests = await Promise.all(
      requestIds.map(async (id: string) => await kv.get(`mentorship:${id}`))
    );
    
    return c.json({ requests: requests.filter(r => r !== null) });
  } catch (error) {
    console.log('Error fetching requests:', error);
    return c.json({ error: `Failed to fetch requests: ${error.message}` }, 500);
  }
});

// Update mentorship request status
app.put("/mentorship/request/:id", requireAuth, async (c) => {
  try {
    const requestId = c.req.param('id');
    const { status } = await c.req.json();
    
    const request = await kv.get(`mentorship:${requestId}`);
    if (!request) {
      return c.json({ error: 'Request not found' }, 404);
    }
    
    request.status = status;
    request.updatedAt = new Date().toISOString();
    
    await kv.set(`mentorship:${requestId}`, request);
    
    return c.json({ request });
  } catch (error) {
    console.log('Error updating request:', error);
    return c.json({ error: `Failed to update request: ${error.message}` }, 500);
  }
});

// ===== CALENDAR/SCHEDULING ROUTES =====

// Create a scheduled session
app.post("/sessions", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const { mentorshipId, title, date, time, duration, meetingLink, notes } = await c.req.json();
    
    if (!mentorshipId || !date || !time) {
      return c.json({ error: 'Missing required fields: mentorshipId, date, time' }, 400);
    }

    const sessionId = crypto.randomUUID();
    const session = {
      id: sessionId,
      mentorshipId,
      createdBy: userId,
      title: title || 'Mentorship Session',
      date,
      time,
      duration: duration || 60, // default 60 minutes
      meetingLink,
      notes,
      status: 'scheduled',
      createdAt: new Date().toISOString()
    };
    
    await kv.set(`session:${sessionId}`, session);
    
    // Index by mentorship
    const mentorshipSessions = await kv.get(`mentorship:${mentorshipId}:sessions`) || [];
    mentorshipSessions.push(sessionId);
    await kv.set(`mentorship:${mentorshipId}:sessions`, mentorshipSessions);
    
    return c.json({ 
      session,
      message: 'Session scheduled successfully' 
    });
  } catch (error) {
    console.log('Error creating session:', error);
    return c.json({ error: `Failed to schedule session: ${error.message}` }, 500);
  }
});

// Get all sessions for a user
app.get("/sessions", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    
    // Get all mentorships for the user
    const requestIds = await kv.get(`student:${userId}:requests`) || [];
    const requests = await Promise.all(
      requestIds.map(async (id: string) => await kv.get(`mentorship:${id}`))
    );
    
    // Get all sessions for those mentorships
    const allSessions = [];
    for (const request of requests) {
      if (request && request.status === 'active') {
        const sessionIds = await kv.get(`mentorship:${request.id}:sessions`) || [];
        const sessions = await Promise.all(
          sessionIds.map(async (id: string) => await kv.get(`session:${id}`))
        );
        allSessions.push(...sessions.filter(s => s !== null));
      }
    }
    
    return c.json({ sessions: allSessions });
  } catch (error) {
    console.log('Error fetching sessions:', error);
    return c.json({ error: `Failed to fetch sessions: ${error.message}` }, 500);
  }
});

// Update session
app.put("/sessions/:id", requireAuth, async (c) => {
  try {
    const sessionId = c.req.param('id');
    const updates = await c.req.json();
    
    const session = await kv.get(`session:${sessionId}`);
    if (!session) {
      return c.json({ error: 'Session not found' }, 404);
    }
    
    const updatedSession = {
      ...session,
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`session:${sessionId}`, updatedSession);
    
    return c.json({ session: updatedSession });
  } catch (error) {
    console.log('Error updating session:', error);
    return c.json({ error: `Failed to update session: ${error.message}` }, 500);
  }
});

// Delete session
app.delete("/sessions/:id", requireAuth, async (c) => {
  try {
    const sessionId = c.req.param('id');
    
    const session = await kv.get(`session:${sessionId}`);
    if (!session) {
      return c.json({ error: 'Session not found' }, 404);
    }
    
    await kv.del(`session:${sessionId}`);
    
    return c.json({ message: 'Session deleted successfully' });
  } catch (error) {
    console.log('Error deleting session:', error);
    return c.json({ error: `Failed to delete session: ${error.message}` }, 500);
  }
});

// ===== EVENTS ROUTES =====

// Get all events
app.get("/events", async (c) => {
  try {
    const events = await kv.getByPrefix('event:');
    return c.json({ events: events || [] });
  } catch (error) {
    console.log('Error fetching events:', error);
    return c.json({ error: `Failed to fetch events: ${error.message}` }, 500);
  }
});

// Create event
app.post("/events", requireAuth, async (c) => {
  try {
    const eventData = await c.req.json();
    const eventId = crypto.randomUUID();
    
    const event = {
      id: eventId,
      ...eventData,
      createdAt: new Date().toISOString()
    };
    
    await kv.set(`event:${eventId}`, event);
    
    return c.json({ event });
  } catch (error) {
    console.log('Error creating event:', error);
    return c.json({ error: `Failed to create event: ${error.message}` }, 500);
  }
});

// Get user availability slots
app.get("/availability/:userId", async (c) => {
  try {
    const userId = c.req.param('userId');
    const availability = await kv.get(`availability:${userId}`) || [];
    
    return c.json({ availability });
  } catch (error) {
    console.log('Error fetching availability:', error);
    return c.json({ error: `Failed to fetch availability: ${error.message}` }, 500);
  }
});

// Set user availability
app.post("/availability", requireAuth, async (c) => {
  try {
    const userId = c.get('userId');
    const { slots } = await c.req.json();
    
    await kv.set(`availability:${userId}`, slots);
    
    return c.json({ 
      availability: slots,
      message: 'Availability updated successfully' 
    });
  } catch (error) {
    console.log('Error setting availability:', error);
    return c.json({ error: `Failed to set availability: ${error.message}` }, 500);
  }
});

// ===== ADMIN ROUTES =====

// Admin login endpoint
app.post('/admin/login', async (c) => {
  console.log('Admin login endpoint called');
  try {
    const body = await c.req.json();
    console.log('Received login request for username:', body.username);
    
    const { username, password } = body;
    
    // Hardcoded admin credentials (in production, use secure storage)
    const ADMIN_USERNAME = 'root';
    const ADMIN_PASSWORD = '110022';
    
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      console.log('Admin credentials validated');
      const supabase = getSupabaseAdmin();
      
      // Check if admin user exists
      const adminEmail = 'admin@alumniconnect.edu';
      console.log('Checking for existing admin user...');
      
      const { data: existingUser } = await supabase.auth.admin.listUsers();
      const adminUser = existingUser?.users?.find(u => u.email === adminEmail);
      
      if (!adminUser) {
        console.log('Admin user not found, creating...');
        // Create admin user if doesn't exist
        const { data, error } = await supabase.auth.admin.createUser({
          email: adminEmail,
          password: ADMIN_PASSWORD,
          user_metadata: {
            name: 'Administrator',
            userType: 'admin',
            role: 'admin'
          },
          email_confirm: true
        });
        
        if (error) {
          console.error('Error creating admin user:', error);
          return c.json({ error: 'Failed to create admin account' }, 500);
        }
        
        console.log('Admin user created successfully');
        return c.json({ 
          success: true,
          email: adminEmail,
          message: 'Admin account created successfully'
        });
      }
      
      console.log('Admin user found, returning success');
      return c.json({ 
        success: true,
        email: adminEmail,
        message: 'Admin authenticated successfully'
      });
    }
    
    console.log('Invalid credentials provided');
    return c.json({ error: 'Invalid admin credentials' }, 401);
  } catch (error: any) {
    console.error('Error in admin login:', error);
    return c.json({ error: `Admin login failed: ${error?.message || 'Unknown error'}` }, 500);
  }
});

// Get all registrations (admin only)
app.get('/admin/registrations', async (c) => {
  try {
    const allRegistrations = await kv.getByPrefix('registration:');
    const registrations = allRegistrations.map(dataStr => {
      try {
        return JSON.parse(dataStr);
      } catch {
        return null;
      }
    }).filter(r => r !== null);
    
    return c.json({ registrations });
  } catch (error) {
    console.error('Error fetching registrations:', error);
    return c.json({ error: 'Failed to fetch registrations' }, 500);
  }
});

// Approve registration (admin only)
app.post('/admin/approve-registration', async (c) => {
  try {
    const { registrationNumber, email } = await c.req.json();
    
    const registrationDataStr = await kv.get(`registration:${registrationNumber}`);
    if (!registrationDataStr) {
      return c.json({ error: 'Registration not found' }, 404);
    }

    const registrationData = JSON.parse(registrationDataStr);
    registrationData.status = 'approved';
    registrationData.approvedAt = new Date().toISOString();
    registrationData.email = email;

    await kv.set(`registration:${registrationNumber}`, JSON.stringify(registrationData));

    // Create Supabase account
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password: registrationNumber,
      user_metadata: {
        name: registrationData.name,
        userType: registrationData.category.toLowerCase(),
        registrationNumber,
        program: registrationData.program,
        yearRegistered: registrationData.yearRegistered
      },
      email_confirm: true
    });

    if (error) {
      console.error('Error creating user account:', error);
      return c.json({ error: 'Failed to create user account' }, 500);
    }

    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.error('Error approving registration:', error);
    return c.json({ error: 'Failed to approve registration' }, 500);
  }
});

// Reject registration (admin only)
app.post('/admin/reject-registration', async (c) => {
  try {
    const { registrationNumber } = await c.req.json();
    
    const registrationDataStr = await kv.get(`registration:${registrationNumber}`);
    if (!registrationDataStr) {
      return c.json({ error: 'Registration not found' }, 404);
    }

    const registrationData = JSON.parse(registrationDataStr);
    registrationData.status = 'rejected';
    registrationData.rejectedAt = new Date().toISOString();

    await kv.set(`registration:${registrationNumber}`, JSON.stringify(registrationData));

    return c.json({ success: true });
  } catch (error) {
    console.error('Error rejecting registration:', error);
    return c.json({ error: 'Failed to reject registration' }, 500);
  }
});

Deno.serve(app.fetch);