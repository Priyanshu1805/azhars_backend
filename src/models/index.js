// ─── Collection Model ─────────────────────────────────────────────────────────
const mongoose = require('mongoose');

const collectionSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    slug:        { type: String, required: true, unique: true, lowercase: true },
    description: { type: String },
    image:       { type: String },
    order:       { type: Number, default: 0 },
    isActive:    { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Collection = mongoose.model('Collection', collectionSchema);

// ─── User Model ───────────────────────────────────────────────────────────────
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true, trim: true },
    email:    { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    role:     { type: String, enum: ['user', 'admin'], default: 'user' },
    phone:    { type: String },
    address: {
      street: String, city: String, state: String, zip: String, country: String,
    },
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

const User = mongoose.model('User', userSchema);

// ─── Order Model ──────────────────────────────────────────────────────────────
const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    guestEmail: { type: String },
    items: [
      {
        product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, default: 1 },
        price:    { type: Number, required: true },
      },
    ],
    shippingAddress: {
      name: String, street: String, city: String, state: String, zip: String, country: String,
    },
    subtotal:      { type: Number, required: true },
    shippingCost:  { type: Number, default: 0 },
    total:         { type: Number, required: true },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
    orderStatus:   { type: String, enum: ['processing', 'shipped', 'delivered', 'cancelled'], default: 'processing' },
    notes:         { type: String },
  },
  { timestamps: true }
);

const Order = mongoose.model('Order', orderSchema);

// ─── Testimonial Model ────────────────────────────────────────────────────────
const testimonialSchema = new mongoose.Schema(
  {
    author:    { type: String, required: true },
    content:   { type: String, required: true },
    rating:    { type: Number, min: 1, max: 5, default: 5 },
    isVisible: { type: Boolean, default: true },
    source:    { type: String, default: 'website' },
  },
  { timestamps: true }
);

const Testimonial = mongoose.model('Testimonial', testimonialSchema);

// ─── Newsletter Model ─────────────────────────────────────────────────────────
const newsletterSchema = new mongoose.Schema(
  {
    email:       { type: String, required: true, unique: true, lowercase: true },
    isActive:    { type: Boolean, default: true },
    subscribedAt:{ type: Date, default: Date.now },
  }
);

const Newsletter = mongoose.model('Newsletter', newsletterSchema);

module.exports = { Collection, User, Order, Testimonial, Newsletter };
