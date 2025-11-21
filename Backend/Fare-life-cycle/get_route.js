// utils/route_handler.js

function getRoute(pickupLocation, destination) {
  return new Promise((resolve, reject) => {
    try {
      // Validate input
      if (!pickupLocation || !destination) {
        throw new Error("Both pickup and destination locations are required");
      }

      if (
        typeof pickupLocation.lat !== "number" ||
        typeof pickupLocation.lng !== "number" ||
        typeof destination.lat !== "number" ||
        typeof destination.lng !== "number"
      ) {
        throw new Error("Latitude and longitude must be numbers");
      }

      // Calculate distance using Haversine formula (in kilometers)
      const distance = calculateDistance(
        pickupLocation.lat,
        pickupLocation.lng,
        destination.lat,
        destination.lng
      );

      // Return mock route info (you can extend this with duration, polyline, etc.)
      const routeInfo = {
        distance: distance, // in kilometers
        duration: (distance / 30) * 60, // estimated time in minutes (assuming 30 km/h average speed)
        start_location: pickupLocation,
        end_location: destination,
      };

      resolve(routeInfo);
    } catch (error) {
      reject(error);
    }
  });
}

// Haversine formula to calculate distance between two points in km
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in kilometers

  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distance in kilometers

  return Math.round(distance * 100) / 100; // Round to 2 decimal places
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

// If using ES6 modules
// export default getRoute;

// If using CommonJS
module.exports = getRoute;
