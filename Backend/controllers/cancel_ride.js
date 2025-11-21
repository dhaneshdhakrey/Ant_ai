const Driver = require("../models/driver_model");
// import Booking from "../models/booking_model.js";
// import History from "../models/History.js";

const cancelRide = async (req, res) => {
  try {
    const { driverId } = req.body;

    // Validate input
    if (!driverId) {
      return res.status(400).json({
        success: false,
        message: "Driver ID is required",
      });
    }

    // Find the driver
    const driver = await Driver.findById(driverId);
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver not found",
      });
    }

    // Check if driver is currently on a ride
    if (driver.status === "on_ride") {
      return res.status(400).json({
        success: false,
        message:
          "Cannot cancel ride. Driver is currently on a ride and cannot be canceled.",
      });
    }

    // Update driver status to available
    await Driver.findByIdAndUpdate(
      driverId,
      { status: "availble" },
      { new: true, runValidators: true }
    );

    // Update any pending bookings for this driver
    // await Booking.updateMany(
    //   { driverId: driverId, status: "pending" },
    //   { status: "cancelled" }
    // );

    // // Update history records
    // await History.updateMany(
    //   { driverId: driverId, status: "pending" },
    //   { status: "cancelled", timestamp: new Date() }
    // );

    return res.status(200).json({
      success: true,
      message: "Ride cancelled successfully",
      driverId: driverId,
    });
  } catch (error) {
    console.error("Cancel ride error:", error);
    return res.status(500).json({
      success: false,
      error: "Server error during ride cancellation",
    });
  }
};

module.exports = { cancelRide };
