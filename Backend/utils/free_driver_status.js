// const free_driver_status = require("../utils/free_driver_status");
const driver_status_Handler = require("./driver_status_handler.js");

async function free_driver_status(driverId, status_to_mark = "on_ride") {
  try {
    // Generate random time between 40 and 120 seconds
    const randomTime = Math.floor(Math.random() * (120 - 40 + 1)) + 40;
    const randomTimeMs = randomTime * 1000; // Convert to milliseconds

    console.log(
      `Driver ${driverId} will be marked as ${status_to_mark} after 30 seconds`
    );

    // Wait for the random time
    await new Promise((resolve) => setTimeout(resolve, 30000));

    // Update driver status to 'available' after the random time
    driver_status_Handler(driverId, status_to_mark);

    console.log(
      `Driver ${driverId} status updated to available after ${randomTime} seconds`
    );
    // return randomTime;
  } catch (error) {
    console.error("Error in free_driver_status:", error);
    throw error;
  }
}

module.exports = free_driver_status;
