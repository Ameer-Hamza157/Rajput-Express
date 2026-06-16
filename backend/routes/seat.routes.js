const express = require('express');
const router  = express.Router();
const SeatMap = require('../models/Seat.model');
const { protect } = require('../middleware/auth.middleware');

/* GET /api/seats?routeId=&date=&departureTime= */
router.get('/', async (req, res) => {
  try {
    const { routeId, date, departureTime } = req.query;
    if (!routeId || !date || !departureTime)
      return res.status(400).json({ success: false, message: 'routeId, date and departureTime required' });

    let seatMap = await SeatMap.findOne({ route: routeId, journeyDate: new Date(date), departureTime });
    if (!seatMap)
      seatMap = await SeatMap.initializeSeats(routeId, new Date(date), departureTime, 40);

    // Expire reserved seats older than 10 min
    const now = new Date();
    let dirty = false;
    seatMap.seats.forEach(s => {
      if (s.status === 'reserved' && s.reservedUntil && s.reservedUntil < now) {
        s.status = 'available'; s.reservedUntil = null; s.booking = null; dirty = true;
      }
    });
    if (dirty) {
      seatMap.availableSeats = seatMap.seats.filter(s => s.status === 'available').length;
      seatMap.bookedSeats    = seatMap.seats.filter(s => s.status === 'booked').length;
      await seatMap.save();
    }

    res.json({ success: true, seatMap });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* POST /api/seats/reserve — hold seats 10 min */
router.post('/reserve', protect, async (req, res) => {
  try {
    const { routeId, date, departureTime, seats } = req.body;
    let seatMap = await SeatMap.findOne({ route: routeId, journeyDate: new Date(date), departureTime });
    if (!seatMap) seatMap = await SeatMap.initializeSeats(routeId, new Date(date), departureTime);

    const unavailable = seats.filter(n => {
      const s = seatMap.seats.find(x => x.seatNo === n);
      return s && s.status !== 'available';
    });
    if (unavailable.length)
      return res.status(400).json({ success: false, message: `Seats ${unavailable.join(', ')} unavailable` });

    const reservedUntil = new Date(Date.now() + 10 * 60 * 1000);
    await SeatMap.findOneAndUpdate(
      { route: routeId, journeyDate: new Date(date), departureTime },
      { $set: { 'seats.$[el].status': 'reserved', 'seats.$[el].reservedUntil': reservedUntil } },
      { arrayFilters: [{ 'el.seatNo': { $in: seats } }] }
    );
    res.json({ success: true, message: 'Seats reserved for 10 minutes', reservedUntil });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
