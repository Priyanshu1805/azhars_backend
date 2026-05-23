const express = require('express');
const router  = express.Router();
const { Newsletter } = require('../models');

router.post('/subscribe', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email required' });
    const exists = await Newsletter.findOne({ email });
    if (exists) return res.json({ success: true, message: 'Already subscribed!' });
    await Newsletter.create({ email });
    res.status(201).json({ success: true, message: 'Subscribed successfully!' });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

module.exports = router;
