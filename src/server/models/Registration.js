const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  registrationNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  program: {
    type: String,
    required: true,
  },
  yearRegistered: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    enum: ['Student', 'Alumni'],
    required: true,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
  approvedAt: {
    type: Date,
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
  },
  rejectedAt: {
    type: Date,
  },
  rejectedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
  },
  rejectionReason: {
    type: String,
  },
});

// Indexes for performance
registrationSchema.index({ registrationNumber: 1 });
registrationSchema.index({ status: 1 });
registrationSchema.index({ submittedAt: -1 });
registrationSchema.index({ email: 1 });

module.exports = mongoose.model('Registration', registrationSchema);
