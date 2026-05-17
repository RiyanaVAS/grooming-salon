const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: String,
  price: Number,
  duration: Number,
  description: String,
  category: String,
  isPopular: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('Service', serviceSchema);