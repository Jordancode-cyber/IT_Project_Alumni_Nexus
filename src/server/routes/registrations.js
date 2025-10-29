const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const Alumni = require('../models/Alumni');
const { authenticateAdmin } = require('../middleware/auth');

// Register Student
router.post('/register-student', async (req, res) => {
  try {
    const { name, registrationNumber, program, yearRegistered, category, gender } = req.body;

    // Validation
    if (!name || !registrationNumber || !program || !yearRegistered || !category || !gender) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Check if registration number already exists
    const existing = await Registration.findOne({ registrationNumber });
    if (existing) {
      return res.status(400).json({ error: 'Registration number already exists' });
    }

    // Create registration
    const registration = new Registration({
      name,
      registrationNumber,
      program,
      yearRegistered,
      category,
      gender,
      status: 'pending',
    });

    await registration.save();

    console.log(`🔔 NEW REGISTRATION: ${name} (${registrationNumber})`);

    res.status(201).json({
      success: true,
      message: 'Registration submitted. Please wait for admin approval.',
      registrationNumber: registration.registrationNumber,
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// Get all registrations (Admin only)
router.get('/admin/registrations', authenticateAdmin, async (req, res) => {
  try {
    const registrations = await Registration.find()
      .sort({ submittedAt: -1 })
      .populate('approvedBy', 'username name')
      .populate('rejectedBy', 'username name');

    res.json({
      registrations: registrations.map(reg => ({
        id: reg._id,
        name: reg.name,
        registrationNumber: reg.registrationNumber,
        program: reg.program,
        yearRegistered: reg.yearRegistered,
        category: reg.category,
        gender: reg.gender,
        email: reg.email,
        status: reg.status,
        submittedAt: reg.submittedAt,
        approvedAt: reg.approvedAt,
        approvedBy: reg.approvedBy,
        rejectedAt: reg.rejectedAt,
        rejectedBy: reg.rejectedBy,
        rejectionReason: reg.rejectionReason,
      })),
    });
  } catch (error) {
    console.error('Fetch registrations error:', error);
    res.status(500).json({ error: 'Server error fetching registrations' });
  }
});

// Approve registration (Admin only)
router.post('/admin/approve-registration', authenticateAdmin, async (req, res) => {
  try {
    const { registrationNumber, email } = req.body;

    if (!registrationNumber || !email) {
      return res.status(400).json({ error: 'Registration number and email required' });
    }

    const registration = await Registration.findOne({ registrationNumber });

    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }

    if (registration.status !== 'pending') {
      return res.status(400).json({ error: 'Registration already processed' });
    }

    // Update registration
    registration.status = 'approved';
    registration.email = email.toLowerCase();
    registration.approvedAt = new Date();
    registration.approvedBy = req.admin.id;

    await registration.save();

    // If category is Alumni, create Alumni profile
    if (registration.category === 'Alumni') {
      const alumni = new Alumni({
        name: registration.name,
        email: registration.email,
        registrationNumber: registration.registrationNumber,
        program: registration.program,
        yearGraduated: registration.yearRegistered,
        availableForMentorship: true,
      });

      await alumni.save();
      console.log(`👥 Alumni profile created: ${alumni.name}`);
    }

    const canLoginAt = new Date(registration.approvedAt.getTime() + 5 * 60 * 1000);

    console.log(`✅ Registration Approved: ${registrationNumber}`);
    console.log(`   Can login at: ${canLoginAt.toISOString()}`);

    res.json({
      success: true,
      message: 'Registration approved. Student can login in 5 minutes.',
      user: {
        name: registration.name,
        email: registration.email,
        registrationNumber: registration.registrationNumber,
        approvedAt: registration.approvedAt,
        canLoginAt,
      },
    });
  } catch (error) {
    console.error('Approve registration error:', error);
    res.status(500).json({ error: 'Server error approving registration' });
  }
});

// Reject registration (Admin only)
router.post('/admin/reject-registration', authenticateAdmin, async (req, res) => {
  try {
    const { registrationNumber, reason } = req.body;

    if (!registrationNumber) {
      return res.status(400).json({ error: 'Registration number required' });
    }

    const registration = await Registration.findOne({ registrationNumber });

    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }

    if (registration.status !== 'pending') {
      return res.status(400).json({ error: 'Registration already processed' });
    }

    registration.status = 'rejected';
    registration.rejectedAt = new Date();
    registration.rejectedBy = req.admin.id;
    registration.rejectionReason = reason || 'No reason provided';

    await registration.save();

    console.log(`❌ Registration Rejected: ${registrationNumber}`);

    res.json({
      success: true,
      message: 'Registration rejected',
    });
  } catch (error) {
    console.error('Reject registration error:', error);
    res.status(500).json({ error: 'Server error rejecting registration' });
  }
});

module.exports = router;
