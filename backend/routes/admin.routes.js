const express  = require('express');
const router   = express.Router();
const Booking  = require('../models/Booking.model');
const User     = require('../models/User.model');
const BusRoute = require('../models/Route.model');
const { protect, authorize } = require('../middleware/auth.middleware');

router.use(protect, authorize('admin'));

/* GET /api/admin/stats */
router.get('/stats', async (req, res) => {
  try {
    const [totalBookings, confirmedBookings, cancelledBookings, totalUsers, totalRoutes, revenueAgg, recentBookings] =
      await Promise.all([
        Booking.countDocuments(),
        Booking.countDocuments({ status: 'confirmed' }),
        Booking.countDocuments({ status: 'cancelled' }),
        User.countDocuments({ role: 'user' }),
        BusRoute.countDocuments({ isActive: true }),
        Booking.aggregate([{ $match: { status: 'confirmed' } }, { $group: { _id: null, total: { $sum: '$fare.totalAmount' } } }]),
        Booking.find().populate('route user').sort({ createdAt: -1 }).limit(10),
      ]);

    res.json({
      success: true,
      stats: {
        totalBookings, confirmedBookings, cancelledBookings,
        totalUsers, totalRoutes,
        totalRevenue: revenueAgg[0]?.total || 0,
      },
      recentBookings,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/admin/revenue — monthly */
router.get('/revenue', async (req, res) => {
  try {
    const data = await Booking.aggregate([
      { $match: { status: 'confirmed' } },
      { $group: { _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } }, revenue: { $sum: '$fare.totalAmount' }, bookings: { $sum: 1 } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 },
    ]);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/admin/popular-routes */
router.get('/popular-routes', async (req, res) => {
  try {
    const routes = await Booking.aggregate([
      { $match: { status: 'confirmed' } },
      { $group: { _id: '$route', count: { $sum: 1 }, revenue: { $sum: '$fare.totalAmount' } } },
      { $sort: { count: -1 } }, { $limit: 5 },
      { $lookup: { from: 'busroutes', localField: '_id', foreignField: '_id', as: 'route' } },
      { $unwind: '$route' },
    ]);
    res.json({ success: true, routes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
