const express = require('express');
const router = express.Router();
const Alumni = require('../models/Alumni');
const { optionalAuth } = require('../middleware/auth');

// Get all alumni
router.get('/alumni', optionalAuth, async (req, res) => {
  try {
    const { search, program, year } = req.query;
    
    let query = {};

    // Search by name, bio, or skills
    if (search) {
      query.$text = { $search: search };
    }

    // Filter by program
    if (program) {
      query.program = program;
    }

    // Filter by graduation year
    if (year) {
      query.yearGraduated = parseInt(year);
    }

    const alumni = await Alumni.find(query).sort({ createdAt: -1 });

    res.json({
      alumni: alumni.map(alum => ({
        id: alum._id,
        name: alum.name,
        email: alum.email,
        registrationNumber: alum.registrationNumber,
        program: alum.program,
        yearGraduated: alum.yearGraduated,
        currentCompany: alum.currentCompany,
        currentPosition: alum.currentPosition,
        location: alum.location,
        bio: alum.bio,
        skills: alum.skills,
        linkedin: alum.linkedin,
        twitter: alum.twitter,
        website: alum.website,
        profileImage: alum.profileImage,
        availableForMentorship: alum.availableForMentorship,
        mentorshipAreas: alum.mentorshipAreas,
      })),
    });
  } catch (error) {
    console.error('Fetch alumni error:', error);
    res.status(500).json({ error: 'Server error fetching alumni' });
  }
});

// Get single alumni by ID
router.get('/alumni/:id', optionalAuth, async (req, res) => {
  try {
    const alumni = await Alumni.findById(req.params.id);

    if (!alumni) {
      return res.status(404).json({ error: 'Alumni not found' });
    }

    res.json({
      id: alumni._id,
      name: alumni.name,
      email: alumni.email,
      registrationNumber: alumni.registrationNumber,
      program: alumni.program,
      yearGraduated: alumni.yearGraduated,
      currentCompany: alumni.currentCompany,
      currentPosition: alumni.currentPosition,
      location: alumni.location,
      bio: alumni.bio,
      skills: alumni.skills,
      linkedin: alumni.linkedin,
      twitter: alumni.twitter,
      website: alumni.website,
      profileImage: alumni.profileImage,
      availableForMentorship: alumni.availableForMentorship,
      mentorshipAreas: alumni.mentorshipAreas,
    });
  } catch (error) {
    console.error('Fetch alumni error:', error);
    res.status(500).json({ error: 'Server error fetching alumni' });
  }
});

module.exports = router;
