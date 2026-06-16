const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');

const userSchema = new mongoose.Schema(
  {
    name: {
      type:     String,
      required: [true, 'Name is required'],
      trim:     true,
      maxlength:[60, 'Name too long'],
    },
    email: {
      type:     String,
      required: [true, 'Email is required'],
      unique:   true,
      lowercase:true,
      match:    [/^\S+@\S+\.\S+$/, 'Enter a valid email'],
    },
    password: {
      type:     String,
      required: [true, 'Password is required'],
      minlength:[6, 'Password min 6 chars'],
      select:   false,
    },
    phone: { type: String, trim: true },
    dob:   { type: Date },
    role:  { type: String, enum: ['user','admin'], default: 'user' },
    bookings: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Booking' }],
  },
  { timestamps: true }
);

/* Hash password before save */
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

/* Compare password */
userSchema.methods.matchPassword = function (entered) {
  return bcrypt.compare(entered, this.password);
};

/* Sign JWT */
userSchema.methods.getSignedToken = function () {
  return jwt.sign(
    { id: this._id, role: this.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};

module.exports = mongoose.model('User', userSchema);
