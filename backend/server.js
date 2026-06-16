require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

/* ─────────────────────────────
   MIDDLEWARE
───────────────────────────── */

// CORS (FIXED - NO DUPLICATES)
app.use(
  cors({
    origin: "http://localhost:5173", // React frontend
    credentials: true,
  })
);

// JSON parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ─────────────────────────────
   ROUTES
───────────────────────────── */

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/routes", require("./routes/route.routes"));
app.use("/api/bookings", require("./routes/booking.routes"));
app.use("/api/seats", require("./routes/seat.routes"));
app.use("/api/users", require("./routes/user.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/contact", require("./routes/contact.routes"));

/* ─────────────────────────────
   HEALTH CHECK
───────────────────────────── */

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "🚍 Rajput Express API running",
    time: new Date(),
  });
});

/* ─────────────────────────────
   GLOBAL ERROR HANDLER
───────────────────────────── */

app.use((err, req, res, next) => {
  console.error("❌ ERROR:", err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

/* ─────────────────────────────
   START SERVER
───────────────────────────── */

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");

    app.listen(PORT, () => {
      console.log(`🚍 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:");
    console.error(err);
    process.exit(1);
  });