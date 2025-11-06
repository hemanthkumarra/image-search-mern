// server/models/User.js
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  provider: String,
  providerId: { type: String, index: true },
  name: String,
  email: String,
  avatar: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
