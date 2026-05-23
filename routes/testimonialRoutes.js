const express     = require('express');
const router      = express.Router();
const Testimonial = require('../models/Testimonial');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', async (req, res) => {
  const testimonials = await Testimonial.find({ visible: true }).sort({ createdAt: -1 });
  res.json({ success: true, testimonials });
});

router.post('/', protect, adminOnly, async (req, res) => {
  const t = await Testimonial.create(req.body);
  res.status(201).json({ success: true, testimonial: t });
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Testimonial.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Deleted' });
});

module.exports = router;
