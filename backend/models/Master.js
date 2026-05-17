const mongoose = require('mongoose');

const masterSchema = new mongoose.Schema({
  name: String,
  experience: Number,
  specialization: [String],
  description: String,
  isActive: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Master', masterSchema);