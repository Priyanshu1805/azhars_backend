// ── reviewRoutes.js ────────────────────────────────────────
const express = require('express');
const reviewRouter = express.Router();
const { Review } = require('../models/index');
const Rug = require('../models/Rug');
const { protect, adminOnly } = require('../middleware/auth');

// Get approved reviews for a rug
reviewRouter.get('/rug/:rugId', async (req, res) => {
  try {
    const reviews = await Review.find({ rug: req.params.rugId, approved: true }).sort('-createdAt');
    res.json({ success: true, reviews });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// Post review (auth required)
reviewRouter.post('/', protect, async (req, res) => {
  try {
    const { rug, rating, title, comment } = req.body;
    const review = await Review.create({ rug, user: req.user._id, name: req.user.name, rating, title, comment });
    // update rug rating average
    const reviews = await Review.find({ rug, approved: true });
    const avg = reviews.reduce((a, r) => a + r.rating, 0) / (reviews.length || 1);
    await Rug.findByIdAndUpdate(rug, { 'ratings.average': avg.toFixed(1), 'ratings.count': reviews.length });
    res.status(201).json({ success: true, review });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// Approve review (admin)
reviewRouter.put('/:id/approve', protect, adminOnly, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, { approved: true }, { new: true });
    res.json({ success: true, review });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// ── newsletterRoutes.js ────────────────────────────────────
const newsletterRouter = express.Router();
const { Newsletter } = require('../models/index');

newsletterRouter.post('/subscribe', async (req, res) => {
  try {
    const { email } = req.body;
    const existing = await Newsletter.findOne({ email });
    if (existing) {
      if (existing.subscribed) return res.json({ success: true, message: 'Already subscribed!' });
      existing.subscribed = true;
      await existing.save();
      return res.json({ success: true, message: 'Re-subscribed successfully!' });
    }
    await Newsletter.create({ email });
    res.status(201).json({ success: true, message: 'Subscribed successfully! Welcome to Azhar\'s world.' });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

newsletterRouter.post('/unsubscribe', async (req, res) => {
  try {
    await Newsletter.findOneAndUpdate({ email: req.body.email }, { subscribed: false });
    res.json({ success: true, message: 'Unsubscribed successfully.' });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

module.exports = { reviewRouter, newsletterRouter };

// Re-export for server.js compatibility
module.exports = reviewRouter;
// NOTE: In server.js, import as:
//   const { reviewRouter, newsletterRouter } = require('./routes/reviewRoutes');
