const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Registration = require('../models/Registration');

// Admin Login
router.post('/admin-login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const admin = await Admin.findOne({ username });

    if (!admin) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await admin.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: admin._id, username: admin.username, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    console.log(`✅ Admin logged in: ${username}`);

    res.json({
      success: true,
      token,
      admin: {
        id: admin._id,
        username: admin.username,
        name: admin.name,
      },
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Student Login
router.post('/student-login', async (req, res) => {
  try {
    const { registrationNumber } = req.body;

    if (!registrationNumber) {
      return res.status(400).json({ error: 'Registration number required' });
    }

    const registration = await Registration.findOne({ registrationNumber });

    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }

    // Check status
    if (registration.status === 'pending') {
      return res.json({
        approved: false,
        status: 'pending',
        message: 'Registration pending admin approval',
      });
    }

    if (registration.status === 'rejected') {
      return res.json({
        approved: false,
        status: 'rejected',
        message: 'Registration has been rejected',
        reason: registration.rejectionReason,
      });
    }

    // Check 5-minute delay for approved registrations
    if (registration.status === 'approved') {
      const approvedAt = new Date(registration.approvedAt);
      const now = new Date();
      const minutesSinceApproval = (now - approvedAt) / (1000 * 60);

      if (minutesSinceApproval < 5) {
        const remainingMinutes = Math.ceil(5 - minutesSinceApproval);
        const remainingSeconds = Math.ceil((5 - minutesSinceApproval) * 60);

        return res.json({
          approved: false,
          status: 'processing',
          message: `Your account is being set up. Please wait ${remainingMinutes} minute(s) before logging in.`,
          remainingSeconds,
          approvedAt: registration.approvedAt,
        });
      }

      // 5 minutes have passed, allow login
      const token = jwt.sign(
        {
          id: registration._id,
          registrationNumber: registration.registrationNumber,
          email: registration.email,
          name: registration.name,
          role: registration.category === 'Alumni' ? 'alumni' : 'student',
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      console.log(`✅ Student logged in: ${registration.registrationNumber}`);

      return res.json({
        approved: true,
        email: registration.email,
        name: registration.name,
        category: registration.category,
        token,
      });
    }

    res.status(400).json({ error: 'Invalid registration status' });
  } catch (error) {
    console.error('Student login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

module.exports = router;
