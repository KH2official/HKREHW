const mongoose = require('mongoose');

const studentCodeSchema = new mongoose.Schema({
  code: String,
  class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
  used: { type: Boolean, default: false }
});

module.exports = mongoose.model('StudentCode', studentCodeSchema);