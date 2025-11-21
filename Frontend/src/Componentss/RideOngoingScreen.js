import React, { useEffect, useState } from "react";
import "./ui.css";

// Ride shows the actual ride duration from estimated time and displays fare details
export default function RideOngoingScreen({ driver, fareDetails, onComplete }) {
  // Use estimatedTime from fare (in minutes) converted to seconds, default to 30 if not available
  const estimatedMinutes = fareDetails?.estimatedTime || 0.5; // minimum 0.5 minutes = 30 seconds
  const RIDE_DURATION = Math.max(Math.ceil(estimatedMinutes * 60), 30); // convert to seconds, minimum 30
  const [secondsLeft, setSecondsLeft] = useState(RIDE_DURATION);

  useEffect(() => {
    setSecondsLeft(RIDE_DURATION);

    const interval = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(interval);
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [RIDE_DURATION, driver]);

  function handleCompleteClick() {
    const early = secondsLeft > 0;
    if (early) {
      // show a prompt/notice for early completion
      alert("Ride completed (early)");
    }
    onComplete && onComplete(early);
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Ride Ongoing</h2>

        <p>You are on a ride with:</p>
        <p>
          <b>{driver ? driver.name : "--"}</b> (
          {driver ? driver.vehicleType : "--"})
        </p>

        {fareDetails && (
          <>
            <hr style={{ margin: "15px 0", borderColor: "#ddd" }} />
            <h3 style={{ margin: "10px 0", fontSize: "16px" }}>Fare Details</h3>
            <p>
              <b>Distance:</b> {fareDetails.distance?.toFixed(2) || "--"} km
            </p>
            <p>
              <b>Estimated Time:</b> {estimatedMinutes.toFixed(2)} min
            </p>
            <p>
              <b>Base Fare:</b> ₹{fareDetails.baseFare || "--"}
            </p>
            <p>
              <b>Distance Fare:</b> ₹
              {fareDetails.distanceFare?.toFixed(2) || "--"}
            </p>
            <p>
              <b>Time Fare:</b> ₹{fareDetails.timeFare?.toFixed(2) || "--"}
            </p>
            <p>
              <b>Surge Fare:</b> ₹{fareDetails.surgeFare?.toFixed(2) || "--"}
            </p>
            <h3 style={{ margin: "10px 0", fontSize: "18px", color: "#000" }}>
              <b>Total Fare:</b> ₹{fareDetails.totalFare || "--"}
            </h3>
            <hr style={{ margin: "15px 0", borderColor: "#ddd" }} />
          </>
        )}

        <p>
          <b>Ride ends in:</b> {secondsLeft} seconds
        </p>

        <button className="btn" onClick={handleCompleteClick}>
          Complete Ride
        </button>
      </div>
    </div>
  );
}
