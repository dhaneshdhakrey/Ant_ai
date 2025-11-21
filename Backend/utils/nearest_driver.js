function nearest_driver(drivers, user_latitude, user_longitude) {
  return drivers
    .map((driver) => {
      // Convert Mongoose document to plain object
      const plainDriver =
        typeof driver.toObject === "function"
          ? driver.toObject()
          : JSON.parse(JSON.stringify(driver));

      // Calculate distance using Haversine formula
      const distance = calculateDistance(
        user_latitude,
        user_longitude,
        plainDriver.latitude,
        plainDriver.longitude
      );

      return {
        ...plainDriver,
        distance: distance,
      };
    })
    .sort((a, b) => a.distance - b.distance); // Sort by distance (nearest first)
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
  return R * c; // Distance in kilometers
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

module.exports = nearest_driver;
