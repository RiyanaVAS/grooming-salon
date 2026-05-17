const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const adminSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  email: String
});

// Хешируем пароль перед сохранением
adminSchema.pre('save', function(next) {
  const admin = this;
  if (!admin.isModified('password')) {
    return next();
  }
  bcrypt.hash(admin.password, 10, (err, hash) => {
    if (err) {
      return next(err);
    }
    admin.password = hash;
    next();
  });
});

adminSchema.methods.comparePassword = function(candidatePassword, callback) {
  bcrypt.compare(candidatePassword, this.password, (err, isMatch) => {
    if (err) return callback(err);
    callback(null, isMatch);
  });
};

module.exports = mongoose.model('Admin', adminSchema);