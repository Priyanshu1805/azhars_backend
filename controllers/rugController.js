const Rug = require('../models/Rug');

exports.getAllRugs = async (req, res) => {
  try {
    const { collection, color, featured, search, page = 1, limit = 12 } = req.query;
    const filter = {};
    if (collection) filter.collection = collection;
    if (color)      filter.colors = { $in: [color] };
    if (featured)   filter.featured = true;
    if (search)     filter.$text = { $search: search };
    const total = await Rug.countDocuments(filter);
    const rugs  = await Rug.find(filter)
      .populate('collection', 'name slug')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    res.json({ success: true, total, page: Number(page), pages: Math.ceil(total / limit), rugs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getRugById = async (req, res) => {
  try {
    const rug = await Rug.findById(req.params.id).populate('collection', 'name slug');
    if (!rug) return res.status(404).json({ success: false, message: 'Rug not found' });
    res.json({ success: true, rug });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createRug = async (req, res) => {
  try {
    const rug = await Rug.create(req.body);
    res.status(201).json({ success: true, rug });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateRug = async (req, res) => {
  try {
    const rug = await Rug.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!rug) return res.status(404).json({ success: false, message: 'Rug not found' });
    res.json({ success: true, rug });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteRug = async (req, res) => {
  try {
    const rug = await Rug.findByIdAndDelete(req.params.id);
    if (!rug) return res.status(404).json({ success: false, message: 'Rug not found' });
    res.json({ success: true, message: 'Rug deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
