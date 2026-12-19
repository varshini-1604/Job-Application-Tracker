const mongoose = require('mongoose');

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
      maxlength: [100, 'Company must be at most 100 characters'],
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
      maxlength: [100, 'Role must be at most 100 characters'],
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: `Status must be one of: ${STATUSES.join(', ')}` },
      default: 'Applied',
    },
    appliedDate: { type: Date, default: Date.now },
    location: { type: String, trim: true, default: '' },
    jobLink: {
      type: String,
      trim: true,
      default: '',
      match: [/^$|^https?:\/\/.+/, 'Job link must start with http:// or https://'],
    },
    notes: { type: String, trim: true, maxlength: [500, 'Notes must be at most 500 characters'], default: '' },
  },
  { timestamps: true }
);

const Application = mongoose.model('Application', applicationSchema);

module.exports = Application;
module.exports.STATUSES = STATUSES;