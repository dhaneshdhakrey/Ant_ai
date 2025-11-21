const find_Ride = require("./find_ride");
const nearest_driver = require("../utils/nearest_driver");

async function life_cycle_Handler(obj) {
  // obj has: userId, latitude, longitude, vehicleType etc.
  let available_drivers = await find_Ride(obj);
  let nearest_3_drivers = nearest_driver(
    available_drivers,
    obj.latitude,
    obj.longitude
  );
  console.log("Nearest 3 drivers:", nearest_3_drivers);

  // Return the first 3 nearest drivers
  return nearest_3_drivers.slice(0, 3);
}

module.exports = { default: life_cycle_Handler };
