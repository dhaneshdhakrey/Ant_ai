const Driver = require("../models/driver_model.js");
// import Booking from "../models/booking_model.js";
// import History from "../models/History.js";

const rideCompleted = async (req, res) => {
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
    if (driver.status !== "on_ride") {
      return res.status(400).json({
        success: false,
        message: "no ride found with this id ",
      });
    }

    // Update driver status to available
    const updatedDriver = await Driver.findByIdAndUpdate(
      driverId,
      { status: "availble" },
      { new: true, runValidators: true }
    );

    // Update current booking status to completed
    // await Booking.updateMany(
    //   { driverId: driverId, status: "pending" },
    //   { status: "completed", completedAt: new Date() }
    // );

    // Update history records
    // await History.updateMany(
    //   { driverId: driverId, status: "pending" },
    //   { status: "completed", timestamp: new Date() }
    // );

    return res.status(200).json({
      success: true,
      message: "Ride completed successfully",
      driverId: driverId,
      updatedDriver: {
        _id: updatedDriver._id,
        name: updatedDriver.name,
        status: updatedDriver.status,
        vehicleType: updatedDriver.vehicleType,
      },
    });
  } catch (error) {
    console.error("Ride completed error:", error);
    return res.status(500).json({
      success: false,
      error: "Server error during ride completion",
    });
  }
};
module.exports = rideCompleted;
