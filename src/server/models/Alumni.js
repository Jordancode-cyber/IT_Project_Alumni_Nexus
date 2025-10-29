const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  registrationNumber: {
    type: String,
    required: true,
    unique: true,
  },
  program: {
    type: String,
    required: true,
  },
  yearGraduated: {
    type: Number,
    required: true,
  },
  currentCompany: {
    type: String,
    default: '',
  },
  currentPosition: {
    type: String,
    default: '',
  },
  location: {
    type: String,
    default: '',
  },
  bio: {
    type: String,
    default: '',
  },
  skills: [{
    type: String,
  }],
  linkedin: {
    type: String,
    default: '',
  },
  twitter: {
    type: String,
    default: '',
  },
  website: {
    type: String,
    default: '',
  },
  profileImage: {
    type: String,
    default: '',
  },
  availableForMentorship: {
    type: Boolean,
    default: true,
  },
  mentorshipAreas: [{
    type: String,
  }],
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
alumniSchema.index({ email: 1 });
alumniSchema.index({ registrationNumber: 1 });
alumniSchema.index({ name: 'text', bio: 'text', skills: 'text' });

// Update timestamp on save
alumniSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Alumni', alumniSchema);
