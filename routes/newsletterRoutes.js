const express = require('express');
const router = express.Router();
const { Newsletter } = require('../models/index');

router.post('/subscribe', async (req, res) => {
  try {
    const { email } = req.body;
    const existing = await Newsletter.findOne({ email });
    if (existing) {
      if (existing.subscribed)
        return res.json({ success: true, message: 'Already subscribed!' });
      existing.subscribed = true;
      await existing.save();
      return res.json({ success: true, message: 'Re-subscribed! Welcome back.' });
    }
    await Newsletter.create({ email });
    res.status(201).json({ success: true, message: "Subscribed! Welcome to Azhar's world." });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
