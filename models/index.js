// ── Collection Model ───────────────────────────────────────
const mongoose = require('mongoose');

const collectionSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, unique: true },
    slug:        { type: String, unique: true, lowercase: true },
    description: { type: String },
    image:       { type: String },
    featured:    { type: Boolean, default: false },
    sortOrder:   { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Collection = mongoose.model('Collection', collectionSchema);

// ── User Model ─────────────────────────────────────────────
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
    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Rug' }],
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

// ── Order Model ────────────────────────────────────────────
const orderItemSchema = new mongoose.Schema({
  rug:       { type: mongoose.Schema.Types.ObjectId, ref: 'Rug', required: true },
  name:      { type: String, required: true },
  price:     { type: Number, required: true },
  quantity:  { type: Number, required: true, default: 1 },
  thumbnail: { type: String },
});

const orderSchema = new mongoose.Schema(
  {
    user:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    shippingAddress: {
      name: String, street: String, city: String, state: String, zip: String, country: String, phone: String,
    },
    paymentMethod:  { type: String, default: 'Card' },
    paymentStatus:  { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' },
    orderStatus:    { type: String, enum: ['Processing', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'], default: 'Processing' },
    subtotal:       { type: Number, required: true },
    shippingCost:   { type: Number, default: 0 },
    total:          { type: Number, required: true },
    notes:          { type: String },
  },
  { timestamps: true }
);

const Order = mongoose.model('Order', orderSchema);

// ── Review Model ───────────────────────────────────────────
const reviewSchema = new mongoose.Schema(
  {
    rug:     { type: mongoose.Schema.Types.ObjectId, ref: 'Rug', required: true },
    user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name:    { type: String, required: true },
    rating:  { type: Number, required: true, min: 1, max: 5 },
    title:   { type: String },
    comment: { type: String, required: true },
    approved:{ type: Boolean, default: false },
  },
  { timestamps: true }
);

const Review = mongoose.model('Review', reviewSchema);

// ── Newsletter Model ───────────────────────────────────────
const newsletterSchema = new mongoose.Schema(
  {
    email:      { type: String, required: true, unique: true, lowercase: true },
    subscribed: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Newsletter = mongoose.model('Newsletter', newsletterSchema);

module.exports = { Collection, User, Order, Review, Newsletter };
