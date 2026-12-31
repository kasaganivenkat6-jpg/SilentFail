const mongoose = require('mongoose');
const crypto = require('crypto');

const jobSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true },
  intervalMinutes: { type: Number, required: true, min: 1 },
  // secret code used in the job's check-in URL
  key: { type: String, unique: true, default: () => crypto.randomBytes(16).toString('hex') },
  lastPingAt: Date,
  pings: [Date], // recent check-in history
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);