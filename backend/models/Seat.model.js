const mongoose = require('mongoose');

const seatMapSchema = new mongoose.Schema(
  {
    route:         { type: mongoose.Schema.Types.ObjectId, ref: 'BusRoute', required: true },
    journeyDate:   { type: Date,   required: true },
    departureTime: { type: String, required: true },

    seats: [{
      seatNo:       { type: Number, required: true },
      status:       { type: String, enum: ['available','booked','reserved'], default: 'available' },
      booking:      { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', default: null },
      reservedUntil:{ type: Date, default: null },
    }],

    totalSeats:    { type: Number, default: 40 },
    bookedSeats:   { type: Number, default: 0  },
    availableSeats:{ type: Number, default: 40 },
  },
  { timestamps: true }
);

seatMapSchema.index({ route: 1, journeyDate: 1, departureTime: 1 }, { unique: true });

/* Initialize seats for a journey */
seatMapSchema.statics.initializeSeats = async function (routeId, journeyDate, departureTime, total = 40) {
  const seats = Array.from({ length: total }, (_, i) => ({
    seatNo: i + 1, status: 'available', booking: null, reservedUntil: null,
  }));
  return this.findOneAndUpdate(
    { route: routeId, journeyDate, departureTime },
    { $setOnInsert: { seats, totalSeats: total, availableSeats: total, bookedSeats: 0 } },
    { upsert: true, new: true }
  );
};

module.exports = mongoose.model('SeatMap', seatMapSchema);
