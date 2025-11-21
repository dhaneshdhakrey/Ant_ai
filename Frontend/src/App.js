import React, { useState, useEffect } from "react";

import HomeScreen from "./Componentss/HomeScreen";
import SearchingScreen from "./Componentss/SearchingScreen";
import DriverComingScreen from "./Componentss/DriverComingScreen";
import RideCompletedScreen from "./Componentss/RideCompletedScreen";
import RideOngoingScreen from "./Componentss/RideOngoingScreen";
import Toast from "./Componentss/Toast";

import FareScreen from "./Componentss/FareScreen";

function App() {
  const [screen, setScreen] = useState("home");
  const [driver, setDriver] = useState(null);
  const [myLocation, setMyLocation] = useState(null);
  const [fareDetails, setFareDetails] = useState(null);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [rideTimeoutId, setRideTimeoutId] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("info");

  // Helper function to show toast
  const showToast = (message, type = "info") => {
    setToastMessage(message);
    setToastType(type);
  };

  // 📍 Fetch user location ONCE
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        console.log("📍 MY LOCATION FETCHED:", lat, lng);

        setMyLocation({ lat, lng });
      },
      (error) => {
        console.error("❌ Location error:", error);
      }
    );
  }, []);

  function generateUserId() {
    return "user_" + Math.floor(100000 + Math.random() * 900000);
  }

  const userId = generateUserId();
  console.log("🆔 Generated User ID:", userId);

  // 🎯 Generate random point within radius
  function randomLocationInRadius(lat, lng, radiusKm = 10) {
    const r = radiusKm / 111;
    const u = Math.random();
    const v = Math.random();
    const w = r * Math.sqrt(u);
    const t = 2 * Math.PI * v;

    return {
      lat: lat + w * Math.cos(t),
      lng: lng + w * Math.sin(t),
    };
  }

  const randomDriver = () => ({
    name: ["Rahul", "Amit", "Neha", "Suresh"][Math.floor(Math.random() * 4)],
    vehicleType: ["car", "bike", "auto"][Math.floor(Math.random() * 3)],
  });

  // 🚕 BOOK RIDE
  const bookRide = (bookingInput) => {
    if (!myLocation) {
      alert("Location not fetched yet!");
      return;
    }

    const { destination, vehicle } = bookingInput;

    const pickup = randomLocationInRadius(myLocation.lat, myLocation.lng, 10);
    const drop = randomLocationInRadius(myLocation.lat, myLocation.lng, 10);

    const rideData = {
      userId: userId,
      pickupLocation: { lat: pickup.lat, lng: pickup.lng },
      destination: { lat: drop.lat, lng: drop.lng },
      vehicleType: vehicle,
    };
    console.log("🚖 FINAL DATA SENT TO BACKEND:", rideData);

    // Save booking payload for later (confirm)
    setCurrentBooking(rideData);

    fetch("http://localhost:5000/api/fare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rideData),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("📩 Fare from backend:", data);
        if (!data.success) {
          throw new Error(data.message || "Fare calculation failed");
        }
        // backend returns { success:true, data: fareDetails }
        setFareDetails(data.data || data);
        // showToast("Fare calculated successfully", "success");
        setScreen("fare"); // ➜ Show fare screen ONLY
      })
      .catch((err) => {
        console.error("❌ Fare Error", err);
        showToast("Error: " + err.message, "error");
        setTimeout(() => setScreen("home"), 5000);
      });
  };

  // Cancel ride: call backend cancel endpoint with driver id
  const cancelRide = async (driverObj) => {
    console.log("🚖 Cancelling ride for driver:", driverObj);

    // Clear the auto-start timeout if it exists
    if (rideTimeoutId) {
      clearTimeout(rideTimeoutId);
      setRideTimeoutId(null);
    }

    try {
      if (!driverObj || !driverObj._id) {
        setScreen("home");
        return;
      }

      const res = await fetch("http://localhost:5000/api/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ driverId: driverObj._id }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.message || "Cancel ride failed");
      }
      showToast("Ride cancelled", "success");
    } catch (err) {
      console.error("Cancel API error", err);
      showToast("Error: " + err.message, "error");
      setTimeout(() => setScreen("home"), 5000);
      return;
    }

    setScreen("home");
  };

  // Called when driver arrives and ride should start
  const startRide = () => {
    setScreen("ongoing");
  };

  // Complete ride: call backend completed endpoint then show done
  // `early` is a boolean indicating the user completed ride before full duration
  const completeRide = async (driverObj, early = false) => {
    try {
      if (driverObj && driverObj._id) {
        const res = await fetch("http://localhost:5000/api/completed", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ driverId: driverObj._id, early }),
        });
        const data = await res.json();
        if (!data.success) {
          throw new Error(data.message || "Ride completion failed");
        }
        showToast("Ride completed successfully", "success");
      }
    } catch (err) {
      console.error("Complete API error", err);
      showToast("Error: " + err.message, "error");
      setTimeout(() => setScreen("home"), 5000);
      return;
    }

    setScreen("done");
  };

  return (
    <>
      <Toast
        message={toastMessage}
        type={toastType}
        onClose={() => setToastMessage("")}
      />
      {screen === "fare" && (
        <FareScreen
          fare={fareDetails}
          onConfirm={() => {
            // call backend create booking
            if (!currentBooking) {
              alert("Booking data missing");
              return;
            }

            setScreen("searching");

            fetch("http://localhost:5000/api/create", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(currentBooking),
            })
              .then((res) => res.json())
              .then((data) => {
                console.log("Booking create response:", data);
                if (!data.success) {
                  throw new Error(data.message || "Booking creation failed");
                }
                const drv = data.driver || data;
                // attach ETA to driver object for display
                if (data.time_to_reach) drv.time_to_reach = data.time_to_reach;
                setDriver(drv);
                showToast("Ride confirmed! Driver arriving soon", "success");
                // show driver coming screen with ETA
                setScreen("coming");

                // auto start ride after ETA (backend sends time_to_reach as string seconds)
                const etaSec =
                  parseInt(data.time_to_reach || data.time_to_reach || 5, 10) ||
                  5;
                const timeoutId = setTimeout(() => {
                  startRide();
                }, etaSec * 1000);
                setRideTimeoutId(timeoutId);
              })
              .catch((err) => {
                console.error("Create booking error", err);
                showToast("Error: " + err.message, "error");
                setTimeout(() => setScreen("home"), 5000);
              });
          }}
          onCancel={() => setScreen("home")}
        />
      )}

      {screen === "home" && <HomeScreen onBook={bookRide} />}
      {screen === "searching" && <SearchingScreen />}
      {screen === "coming" && (
        <DriverComingScreen
          driver={driver}
          eta={driver && driver.time_to_reach}
          onCancel={() => cancelRide(driver)}
          onStartRide={startRide}
        />
      )}
      {screen === "ongoing" && (
        <RideOngoingScreen
          driver={driver}
          fareDetails={fareDetails}
          onComplete={(early) => completeRide(driver, early)}
        />
      )}
      {screen === "done" && (
        <RideCompletedScreen onNewRide={() => setScreen("home")} />
      )}
    </>
  );
}

export default App;
