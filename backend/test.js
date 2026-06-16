require("dotenv").config();

console.log("TEST FILE RUNNING");
console.log(JSON.stringify(process.env.MONGO_URI));

const mongoose = require("mongoose");

(async () => {
  try {
    console.log("Connecting...");
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ Connected to MongoDB!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Connection Error:");
    console.error(err);
    process.exit(1);
  }
})();