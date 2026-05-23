const express    = require('express');
const router     = express.Router();
const { Collection } = require('../models');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const collections = await Collection.find({ isActive: true }).sort('order');
    res.json({ success: true, collections });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const col = await Collection.create(req.body);
    res.status(201).json({ success: true, collection: col });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const col = await Collection.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, collection: col });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

module.exports = router;
