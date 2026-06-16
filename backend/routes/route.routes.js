const express   = require('express');
const router    = express.Router();
const BusRoute  = require('../models/Route.model');
const { protect, authorize } = require('../middleware/auth.middleware');

/* GET /api/routes */
router.get('/', async (req, res) => {
  try {
    const { from, to } = req.query;
    const filter = { isActive: true };
    if (from) filter.from = new RegExp(from, 'i');
    if (to)   filter.to   = new RegExp(to,   'i');
    const routes = await BusRoute.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: routes.length, routes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/routes/:id */
router.get('/:id', async (req, res) => {
  try {
    const route = await BusRoute.findById(req.params.id);
    if (!route) return res.status(404).json({ success: false, message: 'Route not found' });
    res.json({ success: true, route });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* POST /api/routes  (admin) */
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const route = await BusRoute.create(req.body);
    res.status(201).json({ success: true, route });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* PUT /api/routes/:id  (admin) */
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const route = await BusRoute.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!route) return res.status(404).json({ success: false, message: 'Route not found' });
    res.json({ success: true, route });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* DELETE /api/routes/:id  (admin) */
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await BusRoute.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Route deactivated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
