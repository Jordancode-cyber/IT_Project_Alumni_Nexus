import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';
import { mockAlumni, mockEvents } from '../../data/mockData';

let supabaseInstance: ReturnType<typeof createSupabaseClient> | null = null;

// Backend Configuration
// Reads from environment variable, defaults to 'production' (real backend)
const BACKEND_MODE: 'mock' | 'production' = 
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_BACKEND_MODE as 'mock' | 'production') || 'production';

// API URL from environment variable
const API_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || 'http://localhost:5001/api';

console.log('🔧 Backend Configuration:', { BACKEND_MODE, API_URL });

export function createClient() {
  if (!supabaseInstance) {
    supabaseInstance = createSupabaseClient(
      `https://${projectId}.supabase.co`,
      publicAnonKey
    );
  }
  return supabaseInstance;
}

// Mock data storage for demo mode - initialized with mock data
const mockStorage = {
  token: null as string | null,
  currentUser: null as any,
  registrations: [] as any[],
  alumni: [...mockAlumni] as any[], // Initialize with mock alumni data
  events: [...mockEvents] as any[], // Initialize with mock events data
  sessions: [] as any[],
  mentorshipRequests: [] as any[],
};

// Mock API responses
async function mockApiRequest(endpoint: string, options: RequestInit = {}) {
  const method = options.method || 'GET';
  const body = options.body ? JSON.parse(options.body as string) : {};
  
  console.log('🎭 MOCK API Request:', method, endpoint);
  console.log('📦 Mock Storage Status:', {
    alumni: mockStorage.alumni.length,
    events: mockStorage.events.length,
    registrations: mockStorage.registrations.length,
    sessions: mockStorage.sessions.length,
    mentorshipRequests: mockStorage.mentorshipRequests.length,
  });
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));

  // Admin Login
  if (endpoint === '/admin/login' && method === 'POST') {
    if (body.username === 'root' && body.password === '110022') {
      mockStorage.token = 'mock-admin-token-' + Date.now();
      mockStorage.currentUser = {
        id: 'admin-1',
        email: 'admin@alumniconnect.edu',
        name: 'Administrator',
        userType: 'admin',
      };
      return {
        success: true,
        email: 'admin@alumniconnect.edu',
        token: mockStorage.token,
        user: mockStorage.currentUser,
      };
    }
    throw new Error('Invalid admin credentials');
  }

  // Student Login
  if (endpoint === '/student-login' && method === 'POST') {
    const registration = mockStorage.registrations.find(
      r => r.registrationNumber === body.registrationNumber
    );
    
    if (!registration) {
      throw new Error('Registration not found');
    }

    if (registration.status === 'pending') {
      return {
        approved: false,
        status: 'pending',
        message: 'Registration pending admin approval',
      };
    }

    if (registration.status === 'rejected') {
      return {
        approved: false,
        status: 'rejected',
        message: 'Registration has been rejected',
      };
    }

    // Check if 5 minutes have passed since approval
    if (registration.status === 'approved') {
      const approvedAt = new Date(registration.approvedAt);
      const now = new Date();
      const minutesSinceApproval = (now.getTime() - approvedAt.getTime()) / (1000 * 60);
      
      if (minutesSinceApproval < 5) {
        const remainingMinutes = Math.ceil(5 - minutesSinceApproval);
        const remainingSeconds = Math.ceil((5 - minutesSinceApproval) * 60);
        
        return {
          approved: false,
          status: 'processing',
          message: `Your account is being set up. Please wait ${remainingMinutes} minute(s) before logging in.`,
          remainingSeconds: remainingSeconds,
          approvedAt: registration.approvedAt,
        };
      }

      // 5 minutes have passed, allow login
      mockStorage.token = 'mock-student-token-' + Date.now();
      mockStorage.currentUser = {
        id: 'student-' + registration.registrationNumber,
        email: registration.email,
        name: registration.name,
        userType: registration.category === 'Alumni' ? 'alumni' : 'student',
        registrationNumber: registration.registrationNumber,
      };

      return {
        approved: true,
        email: registration.email,
        name: registration.name,
        category: registration.category,
        token: mockStorage.token,
      };
    }

    throw new Error('Invalid registration status');
  }

  // Register Student
  if (endpoint === '/register-student' && method === 'POST') {
    const existingReg = mockStorage.registrations.find(
      r => r.registrationNumber === body.registrationNumber
    );
    
    if (existingReg) {
      throw new Error('Registration number already exists');
    }

    const newRegistration = {
      ...body,
      id: 'reg-' + Date.now(),
      status: 'pending',
      submittedAt: new Date().toISOString(),
    };

    mockStorage.registrations.push(newRegistration);

    // Log notification for admin
    console.log('🔔 NEW REGISTRATION NOTIFICATION:', {
      name: newRegistration.name,
      registrationNumber: newRegistration.registrationNumber,
      program: newRegistration.program,
      submittedAt: newRegistration.submittedAt,
    });

    // Simulate browser notification (if permission granted)
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      new Notification('New Student Registration', {
        body: `${newRegistration.name} (${newRegistration.registrationNumber}) has registered`,
        icon: '/icon.png',
      });
    }

    return {
      success: true,
      message: 'Registration submitted. Please wait for admin approval.',
      registrationNumber: newRegistration.registrationNumber,
    };
  }

  // Get Registrations (Admin)
  if (endpoint === '/admin/registrations' && method === 'GET') {
    return { registrations: mockStorage.registrations };
  }

  // Approve Registration (Admin)
  if (endpoint === '/admin/approve-registration' && method === 'POST') {
    const registration = mockStorage.registrations.find(
      r => r.registrationNumber === body.registrationNumber
    );
    
    if (registration) {
      const approvalTime = new Date();
      registration.status = 'approved';
      registration.email = body.email;
      registration.approvedAt = approvalTime.toISOString();
      registration.approvedBy = mockStorage.currentUser?.id || 'admin';
      
      console.log('✅ Registration Approved:', {
        registrationNumber: registration.registrationNumber,
        approvedAt: registration.approvedAt,
        email: registration.email,
        canLoginAt: new Date(approvalTime.getTime() + 5 * 60 * 1000).toISOString(),
      });
      registration.approvedAt = new Date().toISOString();
      
      return {
        success: true,
        user: {
          id: 'student-' + registration.registrationNumber,
          email: body.email,
          name: registration.name,
        },
      };
    }
    throw new Error('Registration not found');
  }

  // Reject Registration (Admin)
  if (endpoint === '/admin/reject-registration' && method === 'POST') {
    const registration = mockStorage.registrations.find(
      r => r.registrationNumber === body.registrationNumber
    );
    
    if (registration) {
      registration.status = 'rejected';
      registration.rejectedAt = new Date().toISOString();
      return { success: true };
    }
    throw new Error('Registration not found');
  }

  // Get Alumni
  if (endpoint === '/alumni' && method === 'GET') {
    console.log('Returning alumni data:', mockStorage.alumni.length, 'alumni');
    return { alumni: mockStorage.alumni };
  }

  // Get Single Alumni
  if (endpoint.startsWith('/alumni/') && method === 'GET') {
    const id = endpoint.split('/alumni/')[1];
    const alumni = mockStorage.alumni.find(a => a.id === id);
    if (alumni) {
      return { alumni };
    }
    throw new Error('Alumni not found');
  }

  // Create/Update Alumni Profile
  if (endpoint === '/alumni' && method === 'POST') {
    const existingIndex = mockStorage.alumni.findIndex(a => a.id === body.id);
    if (existingIndex >= 0) {
      mockStorage.alumni[existingIndex] = { ...mockStorage.alumni[existingIndex], ...body };
      return { success: true, alumni: mockStorage.alumni[existingIndex] };
    } else {
      const newAlumni = { ...body, id: 'alumni-' + Date.now() };
      mockStorage.alumni.push(newAlumni);
      return { success: true, alumni: newAlumni };
    }
  }

  // Get Events
  if (endpoint === '/events' && method === 'GET') {
    console.log('Returning events data:', mockStorage.events.length, 'events');
    return { events: mockStorage.events };
  }

  // Create Event
  if (endpoint === '/events' && method === 'POST') {
    const newEvent = { ...body, id: 'event-' + Date.now() };
    mockStorage.events.push(newEvent);
    return { success: true, event: newEvent };
  }

  // Get Sessions
  if (endpoint === '/sessions' && method === 'GET') {
    return { sessions: mockStorage.sessions };
  }

  // Create Session
  if (endpoint === '/sessions' && method === 'POST') {
    const newSession = { 
      ...body, 
      id: 'session-' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'scheduled',
    };
    mockStorage.sessions.push(newSession);
    return { success: true, session: newSession };
  }

  // Get Mentorship Requests
  if (endpoint === '/mentorship/requests' && method === 'GET') {
    return { requests: mockStorage.mentorshipRequests };
  }

  // Create Mentorship Request
  if (endpoint === '/mentorship/request' && method === 'POST') {
    const newRequest = {
      ...body,
      id: 'request-' + Date.now(),
      status: 'pending',
      requestedAt: new Date().toISOString(),
    };
    mockStorage.mentorshipRequests.push(newRequest);
    return { success: true, request: newRequest };
  }

  // Update Mentorship Request Status
  if (endpoint.startsWith('/mentorship/request/') && method === 'PUT') {
    const id = endpoint.split('/mentorship/request/')[1];
    const request = mockStorage.mentorshipRequests.find(r => r.id === id);
    if (request) {
      request.status = body.status;
      request.updatedAt = new Date().toISOString();
      return { success: true, request };
    }
    throw new Error('Request not found');
  }

  // Default response for unhandled endpoints
  console.warn('Unhandled mock endpoint:', endpoint, method);
  return { success: true, message: 'Mock response' };
}

// API helper for making authenticated requests to the backend
export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
) {
  // Use mock data if in mock mode
  if (BACKEND_MODE === 'mock') {
    return mockApiRequest(endpoint, options);
  }

  // Production backend mode (Express + MongoDB)
  if (BACKEND_MODE === 'production') {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Add custom headers from options
    if (options.headers) {
      Object.assign(headers, options.headers);
    }

    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const url = `${API_URL}${endpoint}`;
    console.log('🚀 API Request:', url, options.method || 'GET');

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      console.log('📡 API Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ API Error response:', errorText);
        
        let error;
        try {
          error = JSON.parse(errorText);
        } catch {
          error = { error: errorText || 'Request failed' };
        }
        
        throw new Error(error.error || `Request failed with status ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ API Response data:', data);
      
      // Save token if returned
      if (data.token) {
        localStorage.setItem('auth_token', data.token);
        console.log('🔑 Token saved to localStorage');
      }
      
      return data;
    } catch (err: any) {
      console.error('❌ API Request error:', err);
      if (err.message.includes('fetch') || err.message.includes('Failed to fetch')) {
        throw new Error(`Unable to connect to server. Make sure backend is running at ${API_URL}`);
      }
      throw err;
    }
  }

  // Fallback (should never reach here)
  throw new Error(`Unknown backend mode: ${BACKEND_MODE}`);
}
