require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth');
const registrationRoutes = require('./routes/registrations');
const alumniRoutes = require('./routes/alumni');
const eventRoutes = require('./routes/events');
const mentorshipRoutes = require('./routes/mentorships');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration
const corsOptions = {
  origin: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
};
app.use(cors(corsOptions));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    mode: 'production',
    database: 'MongoDB',
  });
});

// API Routes
app.use('/api', authRoutes);
app.use('/api', registrationRoutes);
app.use('/api', alumniRoutes);
app.use('/api', eventRoutes);
app.use('/api', mentorshipRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log('');
  console.log('╔════════════════════════════════════════╗');
  console.log('║   AlumniConnect Backend Server         ║');
  console.log('╚════════════════════════════════════════╝');
  console.log('');
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API Base URL: http://localhost:${PORT}/api`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('');
  console.log('Available endpoints:');
  console.log('  POST   /api/admin-login');
  console.log('  POST   /api/student-login');
  console.log('  POST   /api/register-student');
  console.log('  GET    /api/admin/registrations');
  console.log('  POST   /api/admin/approve-registration');
  console.log('  POST   /api/admin/reject-registration');
  console.log('  GET    /api/alumni');
  console.log('  GET    /api/alumni/:id');
  console.log('  GET    /api/events');
  console.log('  POST   /api/mentorship-requests');
  console.log('  POST   /api/sessions');
  console.log('');
});

module.exports = app;
