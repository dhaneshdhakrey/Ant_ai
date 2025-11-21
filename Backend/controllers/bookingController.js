const life_cycle_Handler =
  require("../Booking-life-cycle/life_cycle_Handler").default;

const History = require("../models/History");
const free_driver_status = require("../utils/free_driver_status");
const driver_status_Handler = require("../utils/driver_status_handler.js");
const { time } = require("console");
// const Booking = require("../models/booking_model");
// -----------------------------------------
// CREATE NEW BOOKING
createBooking = async (req, res) => {
  try {
    const info = req.body;
    const {
      userId,
      pickupLocation,
      destination,
      distance,
      baseFare,
      surgeFare,
      totalFare,
    } = req.body;

    // Validate required fields
    if (!userId || !pickupLocation || !destination) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: userId, pickupLocation",
      });
    }

    // Validate pickupLocation format
    if (!pickupLocation.lat || !pickupLocation.lng) {
      return res.status(400).json({
        success: false,
        message: "pickupLocation must have lat and lng properties",
      });
    }

    // Call life cycle handler to find nearest drivers
    const nearestDrivers = await life_cycle_Handler({
      userId: userId,
      latitude: pickupLocation.lat,
      longitude: pickupLocation.lng,
      vehicleType: info.vehicleType, // pass vehicleType if available
    });

    // Check if any drivers are available
    if (!nearestDrivers || nearestDrivers.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No drivers available" });
    }

    // Get the nearest driver (first in the array)
    const nearestDriver = nearestDrivers[0];

    if (!nearestDriver) {
      return res
        .status(400)
        .json({ success: false, message: "No drivers available" });
    }

    const driverId = nearestDriver._id; // assuming driver has _id field
    console.log("Nearest Driver ID:", driverId);

    // Update driver status to on_ride
    await driver_status_Handler(driverId, "ongoing");

    // Set up automatic status change to free after ride completion
    free_driver_status(driverId, "on_ride");

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking: nearestDriver.name,
      driver: nearestDriver,
      time_to_reach: "30",
    });
  } catch (error) {
    console.error("Create booking error:", error);
    return res.status(500).json({ success: false, error: "Server Error" });
  }
};

module.exports = { createBooking };
