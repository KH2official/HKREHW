const mongoose = require('mongoose');

const homeworkSchema = new mongoose.Schema({
  title: String,
  description: String,
  subject: String,
  dueDate: Date,
  class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
  assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  submissions: [{
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    fileUrl: String,
    submittedAt: Date
  }]
});

module.exports = mongoose.model('Homework', homeworkSchema);