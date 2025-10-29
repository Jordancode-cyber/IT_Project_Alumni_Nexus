const express = require('express');
const router = express.Router();
const MentorshipRequest = require('../models/MentorshipRequest');
const Session = require('../models/Session');
const { authenticateStudent } = require('../middleware/auth');

// Submit mentorship request
router.post('/mentorship-requests', authenticateStudent, async (req, res) => {
  try {
    const {
      mentorId,
      mentorName,
      message,
      areasOfInterest,
    } = req.body;

    if (!mentorId || !mentorName || !message) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const request = new MentorshipRequest({
      studentName: req.user.name,
      studentEmail: req.user.email,
      studentRegistrationNumber: req.user.registrationNumber,
      mentorId,
      mentorName,
      message,
      areasOfInterest: areasOfInterest || [],
    });

    await request.save();

    console.log(`🤝 Mentorship request: ${req.user.name} → ${mentorName}`);

    res.status(201).json({
      success: true,
      message: 'Mentorship request submitted successfully',
      requestId: request._id,
    });
  } catch (error) {
    console.error('Submit mentorship request error:', error);
    res.status(500).json({ error: 'Server error submitting request' });
  }
});

// Get student's mentorship requests
router.get('/my-mentorship-requests', authenticateStudent, async (req, res) => {
  try {
    const requests = await MentorshipRequest.find({
      studentEmail: req.user.email,
    })
      .sort({ createdAt: -1 })
      .populate('mentorId');

    res.json({
      requests: requests.map(req => ({
        id: req._id,
        mentorName: req.mentorName,
        mentorId: req.mentorId,
        message: req.message,
        areasOfInterest: req.areasOfInterest,
        status: req.status,
        createdAt: req.createdAt,
        respondedAt: req.respondedAt,
        responseMessage: req.responseMessage,
      })),
    });
  } catch (error) {
    console.error('Fetch mentorship requests error:', error);
    res.status(500).json({ error: 'Server error fetching requests' });
  }
});

// Schedule session
router.post('/sessions', authenticateStudent, async (req, res) => {
  try {
    const {
      mentorId,
      mentorName,
      date,
      time,
      duration,
      topic,
      description,
      meetingType,
      meetingLink,
      location,
    } = req.body;

    if (!mentorId || !mentorName || !date || !time || !topic) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const session = new Session({
      studentName: req.user.name,
      studentEmail: req.user.email,
      studentRegistrationNumber: req.user.registrationNumber,
      mentorId,
      mentorName,
      date: new Date(date),
      time,
      duration: duration || 60,
      topic,
      description,
      meetingType: meetingType || 'virtual',
      meetingLink,
      location,
    });

    await session.save();

    console.log(`📅 Session scheduled: ${req.user.name} with ${mentorName}`);

    res.status(201).json({
      success: true,
      message: 'Session scheduled successfully',
      sessionId: session._id,
    });
  } catch (error) {
    console.error('Schedule session error:', error);
    res.status(500).json({ error: 'Server error scheduling session' });
  }
});

// Get student's sessions
router.get('/my-sessions', authenticateStudent, async (req, res) => {
  try {
    const sessions = await Session.find({
      studentEmail: req.user.email,
    })
      .sort({ date: 1 })
      .populate('mentorId');

    res.json({
      sessions: sessions.map(session => ({
        id: session._id,
        mentorName: session.mentorName,
        mentorId: session.mentorId,
        date: session.date,
        time: session.time,
        duration: session.duration,
        topic: session.topic,
        description: session.description,
        meetingType: session.meetingType,
        meetingLink: session.meetingLink,
        location: session.location,
        status: session.status,
        notes: session.notes,
      })),
    });
  } catch (error) {
    console.error('Fetch sessions error:', error);
    res.status(500).json({ error: 'Server error fetching sessions' });
  }
});

module.exports = router;
