const fare_calculator = require("../Fare-life-cycle/fare_calculator");

const ride_fare_Controller = async (req, res) => {
  try {
    const { destination, pickupLocation, vehicleType } = req.body;

    if (!destination || !pickupLocation) {
      return res.status(400).json({
        success: false,
        message: "Both destination and pickupLocation are required",
      });
    }

    const fareDetails = await fare_calculator(
      destination,
      pickupLocation,
      vehicleType
    );

    return res.status(200).json({
      success: true,
      data: fareDetails,
    });
  } catch (error) {
    console.error("Calculate fare error:", error);
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
module.exports = { ride_fare_Controller };
