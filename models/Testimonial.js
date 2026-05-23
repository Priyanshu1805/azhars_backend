const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  author:  { type: String, required: true },
  text:    { type: String, required: true },
  rating:  { type: Number, min: 1, max: 5, default: 5 },
  service: { type: String, enum: ['Rug Purchase','Rug Washing','Repair','Restoration','Delivery'] },
  visible: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
