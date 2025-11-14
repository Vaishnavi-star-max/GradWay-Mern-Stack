const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseName: { type: String, required: true },
  collegeName: { type: String, required: true },
  deadline: { type: Date, required: true },
  status: { type: String, enum: ['planned','submitted','accepted','rejected'], default: 'planned' }
}, { timestamps: true });

module.exports = mongoose.model('Application', ApplicationSchema);
