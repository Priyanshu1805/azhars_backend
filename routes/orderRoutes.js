const express = require('express');
const router  = express.Router();
const Order   = require('../models/Order');
const { protect, adminOnly } = require('../middleware/auth');

// Place order
router.post('/', protect, async (req, res) => {
  try {
    const order = await Order.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, order });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Get my orders
router.get('/my', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('items.rug', 'name images salePrice');
  res.json({ success: true, orders });
});

// Admin: all orders
router.get('/', protect, adminOnly, async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').populate('items.rug', 'name');
  res.json({ success: true, orders });
});

// Update order status (admin)
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json({ success: true, order });
});

module.exports = router;
