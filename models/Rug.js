const mongoose = require('mongoose');

const rugSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  sku:         { type: String, required: true, unique: true },
  collection:  { type: mongoose.Schema.Types.ObjectId, ref: 'Collection' },
  origin:      { type: String, enum: ['Persia','India','Pakistan','Tibet','China','Turkey','Contemporary'] },
  size:        { width: Number, length: Number, unit: { type: String, default: 'ft' } },
  material:    [{ type: String, enum: ['Wool','Silk','Cotton','Jute','Synthetic'] }],
  colors:      [String],
  price:       { type: Number, required: true },
  salePrice:   { type: Number },
  images:      [String],
  badges:      [{ type: String, enum: ['Hand Knotted','100% Silk','Antique','Museum Quality','New Arrival'] }],
  description: String,
  knotsPerInch: Number,
  ageYears:    Number,
  inStock:     { type: Boolean, default: true },
  featured:    { type: Boolean, default: false },
  rating:      { type: Number, default: 0 },
  numReviews:  { type: Number, default: 0 },
}, { timestamps: true });

rugSchema.index({ name: 'text', description: 'text' });
module.exports = mongoose.model('Rug', rugSchema);
