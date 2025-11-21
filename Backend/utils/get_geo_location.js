const axios = require("axios");

// Get Lat/Lng from address
async function geocode(address) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      address
    )}`;

    const res = await axios.get(url, {
      headers: { "User-Agent": "TaxiApp/1.0" },
    });

    const data = res.data;

    if (!data[0]) {
      console.log("No location found!");
      return null;
    }

    const result = {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon),
    };

    console.log("Geocode Result:", result);
    return result;
  } catch (err) {
    console.error("Geo API Error:", err.message);
    return null;
  }
}

module.exports = geocode;
