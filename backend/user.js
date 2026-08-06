const mongoose = require('mongoose');

// Schema for the "fitlee" collection inside "user" database
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  level: { type: Number, default: 1 },
  xp: { type: Number, default: 0 },
  joinDate: { type: Date, default: Date.now }
}, { collection: 'fitlee' }); // 👈 Use your collection name here

module.exports = mongoose.model('User', userSchema);
