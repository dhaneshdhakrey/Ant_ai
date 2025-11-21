const Driver = require("../models/driver_model");

async function find_Ride(obj) {
  // obj has: userId, latitude, longitude, vehicleType etc.

  try {
    const filter = {
      status: "availble", // changed: find only free drivers
    };

    if (obj.vehicleType) {
      filter.vehicleType = obj.vehicleType; // added: optional filter
    }

    const drivers = await Driver.find(filter); // changed: using dynamic filter

    return drivers;
  } catch (err) {
    console.error("Error finding drivers:", err);
    return [];
  }
}

module.exports = find_Ride;
