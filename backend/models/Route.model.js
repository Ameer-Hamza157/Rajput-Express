const mongoose = require('mongoose');

const busRouteSchema = new mongoose.Schema(
  {
    from:     { type: String, required: true, trim: true },
    to:       { type: String, required: true, trim: true },
    duration: { type: String, required: true },
    distance: { type: Number },

    price: {
      economy:  { type: Number, required: true },
      business: { type: Number },
      gold:     { type: Number },
    },

    coachClass: {
      type:    String,
      enum:    ['Economy','Business','Gold Class','Royal Sleeper'],
      default: 'Economy',
    },

    totalSeats: { type: Number, default: 40 },

    schedules: [{
      departureTime: String,
      arrivalTime:   String,
      availableDays: {
        type:    [String],
        default: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      },
    }],

    amenities: {
      wifi:          { type: Boolean, default: false },
      ac:            { type: Boolean, default: true  },
      meals:         { type: Boolean, default: false },
      usb:           { type: Boolean, default: false },
      entertainment: { type: Boolean, default: false },
    },

    isActive: { type: Boolean, default: true },
    image:    { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('BusRoute', busRouteSchema);
