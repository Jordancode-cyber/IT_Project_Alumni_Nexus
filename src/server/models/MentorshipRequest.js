const mongoose = require('mongoose');

const mentorshipRequestSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true,
  },
  studentEmail: {
    type: String,
    required: true,
  },
  studentRegistrationNumber: {
    type: String,
    required: true,
  },
  mentorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Alumni',
    required: true,
  },
  mentorName: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  areasOfInterest: [{
    type: String,
  }],
  status: {
    type: String,
    enum: ['pending', 'accepted', 'declined'],
    default: 'pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  respondedAt: {
    type: Date,
  },
  responseMessage: {
    type: String,
  },
});

// Indexes
mentorshipRequestSchema.index({ studentEmail: 1 });
mentorshipRequestSchema.index({ mentorId: 1 });
mentorshipRequestSchema.index({ status: 1 });
mentorshipRequestSchema.index({ createdAt: -1 });

module.exports = mongoose.model('MentorshipRequest', mentorshipRequestSchema);
