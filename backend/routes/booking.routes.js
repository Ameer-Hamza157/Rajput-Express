const express  = require('express');
const router   = express.Router();
const Booking  = require('../models/Booking.model');
const SeatMap  = require('../models/Seat.model');
const User     = require('../models/User.model');
const { protect, authorize } = require('../middleware/auth.middleware');

/* POST /api/bookings  — create */
router.post('/', protect, async (req, res) => {
  try {
    const { routeId, journeyDate, departureTime, seats, passengers, coachClass, baseFare, paymentMethod } = req.body;

    // Check seat availability
    const seatMap = await SeatMap.findOne({ route: routeId, journeyDate: new Date(journeyDate), departureTime });
    if (seatMap) {
      const unavailable = seats.filter(n => {
        const s = seatMap.seats.find(x => x.seatNo === n);
        return s && s.status !== 'available';
      });
      if (unavailable.length)
        return res.status(400).json({ success: false, message: `Seats ${unavailable.join(', ')} are unavailable` });
    }

    const totalAmount = baseFare * seats.length;

    const booking = await Booking.create({
      user: req.user._id, route: routeId,
      journeyDate: new Date(journeyDate), departureTime,
      seats, passengers, coachClass,
      fare: { baseFare, totalAmount },
      payment: { method: paymentMethod || 'card', status: 'paid', paidAt: new Date() },
      status: 'confirmed',
    });

    // Mark seats booked
    await SeatMap.findOneAndUpdate(
      { route: routeId, journeyDate: new Date(journeyDate), departureTime },
      {
        $set: { 'seats.$[el].status': 'booked', 'seats.$[el].booking': booking._id },
        $inc: { bookedSeats: seats.length, availableSeats: -seats.length },
      },
      { arrayFilters: [{ 'el.seatNo': { $in: seats } }], upsert: true }
    );

    await User.findByIdAndUpdate(req.user._id, { $push: { bookings: booking._id } });

    const populated = await booking.populate(['route', 'user']);
    res.status(201).json({ success: true, booking: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/bookings/my */
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('route').sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/bookings/:id */
router.get('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('route user');
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin')
      return res.status(403).json({ success: false, message: 'Not authorized' });
    res.json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* PUT /api/bookings/:id/cancel */
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin')
      return res.status(403).json({ success: false, message: 'Not authorized' });
    if (booking.status === 'cancelled')
      return res.status(400).json({ success: false, message: 'Already cancelled' });

    booking.status = 'cancelled';
    booking.cancellation = { cancelledAt: new Date(), reason: req.body.reason || 'Cancelled by user', refundStatus: 'pending' };
    await booking.save();

    // Free seats
    await SeatMap.findOneAndUpdate(
      { route: booking.route, journeyDate: booking.journeyDate, departureTime: booking.departureTime },
      {
        $set: { 'seats.$[el].status': 'available', 'seats.$[el].booking': null },
        $inc: { bookedSeats: -booking.seats.length, availableSeats: booking.seats.length },
      },
      { arrayFilters: [{ 'el.seatNo': { $in: booking.seats } }] }
    );

    res.json({ success: true, message: 'Booking cancelled. Refund in 3–5 days.', booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/bookings  (admin) */
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = status ? { status } : {};
    const bookings = await Booking.find(filter).populate('route user').sort({ createdAt: -1 })
      .skip((page - 1) * limit).limit(Number(limit));
    const total = await Booking.countDocuments(filter);
    res.json({ success: true, total, page: Number(page), bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
