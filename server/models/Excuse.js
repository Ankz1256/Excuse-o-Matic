const mongoose = require('mongoose');

const excuseSchema = new mongoose.Schema({
  reason: { type: String, required: true },
  date: { type: Date, default: Date.now },
  category: { type: String, required: true },
  rating: { type: Number, required: true },
  notes: { type: String },
});

module.exports = mongoose.model('Excuse', excuseSchema);



/*const mongoose = require("mongoose");

const excuseSchema = new mongoose.Schema({
  reason: { type: String, required: true },
  date: { type: Date, default: Date.now },
  category: { type: String, required: true },
  rating: { type: Number, required: true },
  notes: { type: String }, // Optional
});

module.exports = mongoose.model("Excuse", excuseSchema);*/
