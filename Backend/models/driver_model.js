const mongoose = require("mongoose");

const DriverSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  vehicleType: {
    type: String,
    enum: ["bike", "car", "auto"],
    default: "sedan",
  },

  currentLocation: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
  },

  isAvailable: {
    type: Boolean,
    default: true,
  },
  status: {
    type: String,
    enum: ["availble", "on_ride", "ongoing"],
    default: "pending",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Driver", DriverSchema);
