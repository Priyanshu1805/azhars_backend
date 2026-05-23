const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    sku:         { type: String, unique: true, required: true },
    description: { type: String },
    collection:  { type: mongoose.Schema.Types.ObjectId, ref: 'Collection', required: true },
    origin:      { type: String },                    // e.g. "Persia", "Tibet", "India"
    material:    { type: [String], default: [] },     // ["Wool", "Silk"]
    technique:   { type: String, default: 'Hand Knotted' },
    size: {
      width:  { type: Number },                       // in feet
      length: { type: Number },
      label:  { type: String },                       // "9 x 12"
    },
    colors:       { type: [String], default: [] },    // ["Red", "Blue"]
    images:       { type: [String], default: [] },    // image paths/URLs
    price:        { type: Number, required: true },
    salePrice:    { type: Number },
    inStock:      { type: Boolean, default: true },
    knotCount:    { type: Number },                   // knots per sq inch
    age:          { type: String },                   // "Antique", "Semi-Antique", "New"
    badges:       { type: [String], default: [] },    // ["Hand Knotted", "100% Silk", "Museum Quality"]
    isFeatured:   { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    rating: {
      average: { type: Number, default: 0 },
      count:   { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

// Virtual: discount percentage
productSchema.virtual('discountPercent').get(function () {
  if (this.salePrice && this.price > 0) {
    return Math.round(((this.price - this.salePrice) / this.price) * 100);
  }
  return 0;
});

productSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Product', productSchema);
