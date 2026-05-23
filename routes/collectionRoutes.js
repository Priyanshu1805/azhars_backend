const express    = require('express');
const router     = express.Router();
const Collection = require('../models/Collection');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', async (req, res) => {
  const collections = await Collection.find().sort({ order: 1 });
  res.json({ success: true, collections });
});

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const col = await Collection.create(req.body);
    res.status(201).json({ success: true, collection: col });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  const col = await Collection.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, collection: col });
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Collection.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Collection deleted' });
});

module.exports = router;
