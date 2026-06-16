const mongoose = require('mongoose');
const dotenv   = require('dotenv');
const path     = require('path');

// ✅ Fixed: load .env from the same backend/ folder
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const BusRoute = require('../models/Route.model');
const User     = require('../models/User.model');

const routes = [
  {
    from: 'Sahiwal', to: 'Lahore', duration: '2h 30m', distance: 140,
    price: { economy: 1200, business: 1800, gold: 2400 },
    coachClass: 'Gold Class', totalSeats: 40,
    schedules: [
      { departureTime: '07:00 AM', arrivalTime: '09:30 AM' },
      { departureTime: '11:00 AM', arrivalTime: '01:30 PM' },
      { departureTime: '03:00 PM', arrivalTime: '05:30 PM' },
      { departureTime: '07:00 PM', arrivalTime: '09:30 PM' },
    ],
    amenities: { wifi: true, ac: true, meals: false, usb: true, entertainment: false },
  },
  {
    from: 'Sahiwal', to: 'Karachi', duration: '11h 00m', distance: 1100,
    price: { economy: 4500, business: 6500, gold: 8500 },
    coachClass: 'Royal Sleeper', totalSeats: 36,
    schedules: [
      { departureTime: '06:00 PM', arrivalTime: '05:00 AM' },
      { departureTime: '09:00 PM', arrivalTime: '08:00 AM' },
    ],
    amenities: { wifi: true, ac: true, meals: true, usb: true, entertainment: true },
  },
  {
    from: 'Sahiwal', to: 'Islamabad', duration: '5h 45m', distance: 380,
    price: { economy: 3000, business: 4500, gold: 6000 },
    coachClass: 'Business', totalSeats: 40,
    schedules: [
      { departureTime: '06:00 AM', arrivalTime: '11:45 AM' },
      { departureTime: '12:00 PM', arrivalTime: '05:45 PM' },
      { departureTime: '06:00 PM', arrivalTime: '11:45 PM' },
    ],
    amenities: { wifi: true, ac: true, meals: false, usb: true, entertainment: false },
  },
  {
    from: 'Sahiwal', to: 'Multan', duration: '1h 45m', distance: 120,
    price: { economy: 900, business: 1300, gold: 1700 },
    coachClass: 'Economy', totalSeats: 44,
    schedules: [
      { departureTime: '07:00 AM', arrivalTime: '08:45 AM' },
      { departureTime: '10:00 AM', arrivalTime: '11:45 AM' },
      { departureTime: '01:00 PM', arrivalTime: '02:45 PM' },
      { departureTime: '04:00 PM', arrivalTime: '05:45 PM' },
      { departureTime: '07:00 PM', arrivalTime: '08:45 PM' },
    ],
    amenities: { wifi: false, ac: true, meals: false, usb: false, entertainment: false },
  },
  {
    from: 'Lahore', to: 'Karachi', duration: '14h 00m', distance: 1200,
    price: { economy: 5500, business: 8000, gold: 11000 },
    coachClass: 'Royal Sleeper', totalSeats: 36,
    schedules: [
      { departureTime: '05:00 PM', arrivalTime: '07:00 AM' },
      { departureTime: '08:00 PM', arrivalTime: '10:00 AM' },
    ],
    amenities: { wifi: true, ac: true, meals: true, usb: true, entertainment: true },
  },
  {
    from: 'Islamabad', to: 'Peshawar', duration: '2h 00m', distance: 170,
    price: { economy: 800, business: 1200, gold: 1600 },
    coachClass: 'Economy', totalSeats: 44,
    schedules: [
      { departureTime: '08:00 AM', arrivalTime: '10:00 AM' },
      { departureTime: '12:00 PM', arrivalTime: '02:00 PM' },
      { departureTime: '04:00 PM', arrivalTime: '06:00 PM' },
    ],
    amenities: { wifi: false, ac: true, meals: false, usb: false, entertainment: false },
  },
];

async function seed() {
  try {
    console.log('🔄  Connecting to MongoDB...');
    console.log('📍  MONGO_URI:', process.env.MONGO_URI ? '✅ Found' : '❌ NOT FOUND — check your .env file');

    if (!process.env.MONGO_URI) {
      console.error('\n❌  MONGO_URI is undefined!');
      console.error('👉  Make sure backend/.env exists and contains:');
      console.error('    MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/rajputexpress\n');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅  MongoDB connected');

    await BusRoute.deleteMany({});
    console.log('🗑   Cleared existing routes');

    await BusRoute.insertMany(routes);
    console.log(`✅  Seeded ${routes.length} routes`);

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@rajputexpress.com' });
    if (!adminExists) {
      await User.create({
        name:     'Admin',
        email:    'admin@rajputexpress.com',
        password: 'admin123',
        role:     'admin',
      });
      console.log('✅  Admin created  →  admin@rajputexpress.com  /  admin123');
    } else {
      console.log('ℹ️   Admin already exists — skipped');
    }

    console.log('\n🚍  Seed complete! You can now run: npm run dev\n');
    process.exit(0);
  } catch (err) {
    console.error('❌  Seed failed:', err.message);
    process.exit(1);
  }
}

seed();