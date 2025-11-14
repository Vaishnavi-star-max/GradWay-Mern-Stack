const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  stream: { type: String },
  duration: { type: String },
  eligibility: { type: String },
  exams: [String],
  syllabus: { type: String },
  careerScope: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Course', CourseSchema);
