const express = require('express');
const router  = express.Router();
const { Testimonial } = require('../models');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ isVisible: true }).sort('-createdAt');
    res.json({ success: true, testimonials });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const t = await Testimonial.create(req.body);
    res.status(201).json({ success: true, testimonial: t });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

module.exports = router;
