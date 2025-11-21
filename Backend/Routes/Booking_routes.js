const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");
const ride_fare_Controller = require("../controllers/ride_fare_controller.js");
const cancelRide = require("../controllers/cancel_ride.js");
const rideCompleted = require("../controllers/complete_ride_handler.js");
router.post("/create", bookingController.createBooking);
router.post("/fare", ride_fare_Controller.ride_fare_Controller);
router.post("/cancel", cancelRide.cancelRide);
router.post("/completed", rideCompleted);
// router.post("/status", bookingController.ride_satus);

module.exports = router;
