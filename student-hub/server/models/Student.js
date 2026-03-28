const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name:  { type: String, required: [true, 'Name is required'], trim: true },
  dept:  { type: String, required: true, enum: ['CSE','IT','ECE','MECH','CIVIL'] },
  mark:  { type: Number, min: 0, max: 100, default: 0 },
  email: { type: String, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
