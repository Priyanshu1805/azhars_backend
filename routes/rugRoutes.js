const express = require('express');
const router  = express.Router();
const { getAllRugs, getRugById, createRug, updateRug, deleteRug } = require('../controllers/rugController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/',       getAllRugs);
router.get('/:id',    getRugById);
router.post('/',      protect, adminOnly, createRug);
router.put('/:id',    protect, adminOnly, updateRug);
router.delete('/:id', protect, adminOnly, deleteRug);

module.exports = router;
