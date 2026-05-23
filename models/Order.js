const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{
    rug:       { type: mongoose.Schema.Types.ObjectId, ref: 'Rug' },
    quantity:  { type: Number, default: 1 },
    price:     Number,
  }],
  totalAmount: Number,
  status:      { type: String, enum: ['pending','confirmed','shipped','delivered','cancelled'], default: 'pending' },
  shippingAddress: {
    street: String, city: String, state: String, zip: String, country: String,
  },
  paymentStatus: { type: String, enum: ['unpaid','paid','refunded'], default: 'unpaid' },
  notes:       String,
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
