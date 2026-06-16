const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    bookingId: { type: String, unique: true },

    user:  { type: mongoose.Schema.Types.ObjectId, ref: 'User',     required: true },
    route: { type: mongoose.Schema.Types.ObjectId, ref: 'BusRoute', required: true },

    journeyDate:   { type: Date,   required: true },
    departureTime: { type: String, required: true },

    seats:      [{ type: Number }],
    coachClass: { type: String, default: 'Economy' },

    passengers: [{
      name:   { type: String, required: true },
      age:    { type: Number },
      seatNo: { type: Number, required: true },
    }],

    fare: {
      baseFare:    { type: Number, required: true },
      discount:    { type: Number, default: 0 },
      tax:         { type: Number, default: 0 },
      totalAmount: { type: Number, required: true },
    },

    promoCode: String,

    payment: {
      method:        { type: String, enum: ['card','cash','online'], default: 'card' },
      status:        { type: String, enum: ['pending','paid','refunded','failed'], default: 'pending' },
      transactionId: String,
      paidAt:        Date,
    },

    status: {
      type:    String,
      enum:    ['confirmed','pending','cancelled','completed'],
      default: 'pending',
    },

    cancellation: {
      cancelledAt:  Date,
      reason:       String,
      refundStatus: { type: String, enum: ['none','pending','processed'], default: 'none' },
    },
  },
  { timestamps: true }
);

/* Auto-generate booking ID */
bookingSchema.pre('save', async function (next) {
  if (!this.bookingId) {
    const count   = await mongoose.model('Booking').countDocuments();
    this.bookingId = `RE-${String(count + 1001).padStart(5, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
