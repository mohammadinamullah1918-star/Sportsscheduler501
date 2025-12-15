// models/Activity.js
const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  type: { type: String, enum:['create_session','join_session','cancel_session'], required:true },
  session: { type: mongoose.Schema.Types.ObjectId, ref: 'Session' },
  message: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Activity', activitySchema);
