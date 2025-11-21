const Driver = require("../models/driver_model");

async function driver_status_Handler(driverId, status) {
  try {
    // Validate status
    const validStatuses = ["availble", "on_ride", "ongoing"];
    if (!validStatuses.includes(status.toLowerCase())) {
      throw new Error(
        `Invalid status. Valid statuses are: ${validStatuses.join(", ")}`
      );
    }

    // Update driver status in database
    const updatedDriver = await Driver.findByIdAndUpdate(
      driverId,
      { status: status.toLowerCase() },
      { new: true, runValidators: true } // Return updated document and run schema validations
    );

    if (!updatedDriver) {
      throw new Error("Driver not found");
    }

    console.log(`Driver ${driverId} status updated to ${status}`);
    return updatedDriver;
  } catch (error) {
    console.error("Error updating driver status:", error);
    throw error;
  }
}
module.exports = driver_status_Handler;
