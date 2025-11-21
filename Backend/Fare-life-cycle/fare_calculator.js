const getRoute = require("./get_route");
async function fare_calculator(
  destination,
  pickupLocation,
  vehicleType = "car"
) {
  try {
    // Validate input
    if (!destination || !destination.lat || !destination.lng) {
      throw new Error("Destination must have lat and lng properties");
    }

    if (!pickupLocation || !pickupLocation.lat || !pickupLocation.lng) {
      throw new Error("Pickup location must have lat and lng properties");
    }

    // Get route details
    const routeInfo = await getRoute(pickupLocation, destination);

    // Extract distance from route (assuming it's in kilometers)
    const distance = routeInfo.distance; // in kilometers

    // Fare calculation constants
    const baseFare = getBaseFare(vehicleType);
    const perKmRate = getPerKmRate(vehicleType);
    const timeRate = 0.5; // per minute
    const surgeMultiplier = calculateSurgeMultiplier(); // 1.0 to 2.0 based on demand

    // Calculate time in minutes (assuming speed of 30 km/h as average)
    const estimatedTime = (distance / 30) * 60; // time in minutes

    // Calculate fares
    const distanceFare = Math.max(distance * perKmRate, baseFare);
    const timeFare = estimatedTime * timeRate;
    const baseFareAmount = baseFare;

    // Calculate surge fare
    const subTotal = distanceFare + timeFare;
    const surgeFare = (subTotal - baseFareAmount) * (surgeMultiplier - 1);
    const totalFare = subTotal + surgeFare;

    return {
      pickupLocation,
      destination,
      distance: distance,
      estimatedTime: Math.round(estimatedTime * 100) / 100, // round to 2 decimals
      baseFare: Math.round(baseFareAmount * 100) / 100,
      distanceFare: Math.round(distanceFare * 100) / 100,
      timeFare: Math.round(timeFare * 100) / 100,
      surgeFare: Math.round(surgeFare * 100) / 100,
      totalFare: Math.round(totalFare * 100) / 100,
      vehicleType,
      surgeMultiplier: Math.round(surgeMultiplier * 100) / 100,
    };
  } catch (error) {
    console.error("Ride fare calculation error:", error);
    throw error;
  }
}

// Helper functions
function getBaseFare(vehicleType) {
  const baseFares = {
    bike: 10.0,
    car: 25.0,
    auto: 14.0,
  };
  return baseFares[vehicleType.toLowerCase()] || baseFares["car"];
}

function getPerKmRate(vehicleType) {
  const rates = {
    bike: 8.0,
    car: 15.0,
    auto: 10.0,
  };
  return rates[vehicleType.toLowerCase()] || rates["car"];
}

function calculateSurgeMultiplier() {
  const hour = new Date().getHours();

  // Higher surge during peak hours (8-10 AM, 6-8 PM)
  if ((hour >= 8 && hour <= 10) || (hour >= 18 && hour <= 20)) {
    return 1.0 + Math.random() * 0.5; // 1.0 to 1.5
  }

  // Random surge factor between 1.0 and 1.3 for other times
  return 1.0;
}

module.exports = fare_calculator;
