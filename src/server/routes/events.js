const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const { optionalAuth, authenticateAdmin } = require('../middleware/auth');

// Get all events
router.get('/events', optionalAuth, async (req, res) => {
  try {
    const { status, category } = req.query;
    
    let query = {};

    if (status) {
      query.status = status;
    } else {
      // Default: show upcoming and ongoing events
      query.status = { $in: ['upcoming', 'ongoing'] };
    }

    if (category) {
      query.category = category;
    }

    const events = await Event.find(query).sort({ date: 1 });

    res.json({
      events: events.map(event => ({
        id: event._id,
        title: event.title,
        description: event.description,
        date: event.date,
        time: event.time,
        location: event.location,
        category: event.category,
        organizer: event.organizer,
        capacity: event.capacity,
        registeredCount: event.registeredCount,
        imageUrl: event.imageUrl,
        isVirtual: event.isVirtual,
        meetingLink: event.meetingLink,
        status: event.status,
      })),
    });
  } catch (error) {
    console.error('Fetch events error:', error);
    res.status(500).json({ error: 'Server error fetching events' });
  }
});

// Get single event
router.get('/events/:id', optionalAuth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json({
      id: event._id,
      title: event.title,
      description: event.description,
      date: event.date,
      time: event.time,
      location: event.location,
      category: event.category,
      organizer: event.organizer,
      capacity: event.capacity,
      registeredCount: event.registeredCount,
      imageUrl: event.imageUrl,
      isVirtual: event.isVirtual,
      meetingLink: event.meetingLink,
      status: event.status,
    });
  } catch (error) {
    console.error('Fetch event error:', error);
    res.status(500).json({ error: 'Server error fetching event' });
  }
});

// Create event (Admin only)
router.post('/admin/events', authenticateAdmin, async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      time,
      location,
      category,
      organizer,
      capacity,
      imageUrl,
      isVirtual,
      meetingLink,
    } = req.body;

    if (!title || !description || !date || !time || !location) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const event = new Event({
      title,
      description,
      date: new Date(date),
      time,
      location,
      category: category || 'Other',
      organizer: organizer || 'Alumni Office',
      capacity,
      imageUrl,
      isVirtual: isVirtual || false,
      meetingLink,
      createdBy: req.admin.id,
    });

    await event.save();

    console.log(`📅 Event created: ${title}`);

    res.status(201).json({
      success: true,
      event: {
        id: event._id,
        title: event.title,
      },
    });
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ error: 'Server error creating event' });
  }
});

// Update event (Admin only)
router.put('/admin/events/:id', authenticateAdmin, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    const updates = req.body;
    Object.keys(updates).forEach(key => {
      if (updates[key] !== undefined) {
        event[key] = updates[key];
      }
    });

    await event.save();

    console.log(`📅 Event updated: ${event.title}`);

    res.json({
      success: true,
      event: {
        id: event._id,
        title: event.title,
      },
    });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ error: 'Server error updating event' });
  }
});

// Delete event (Admin only)
router.delete('/admin/events/:id', authenticateAdmin, async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    console.log(`📅 Event deleted: ${event.title}`);

    res.json({
      success: true,
      message: 'Event deleted',
    });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ error: 'Server error deleting event' });
  }
});

module.exports = router;
