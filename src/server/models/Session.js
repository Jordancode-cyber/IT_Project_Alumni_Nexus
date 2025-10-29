const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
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
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  duration: {
    type: Number, // in minutes
    default: 60,
  },
  topic: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  meetingType: {
    type: String,
    enum: ['virtual', 'in-person'],
    default: 'virtual',
  },
  meetingLink: {
    type: String,
  },
  location: {
    type: String,
  },
  status: {
    type: String,
    enum: ['scheduled', 'completed', 'cancelled', 'rescheduled'],
    default: 'scheduled',
  },
  notes: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Indexes
sessionSchema.index({ studentEmail: 1 });
sessionSchema.index({ mentorId: 1 });
sessionSchema.index({ date: 1 });
sessionSchema.index({ status: 1 });

sessionSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Session', sessionSchema);
