import React from "react";
import "./ui.css";

export default function DriverComingScreen({
  driver,
  eta,
  onCancel,
  onStartRide,
}) {
  const etaDisplay = eta || (driver && driver.time_to_reach) || 5;

  return (
    <div className="container">
      <div className="card">
        <h2>Driver is Coming</h2>
        <p>
          <b>Driver:</b> {driver ? driver.name : "--"}
        </p>
        <p>
          <b>Vehicle:</b> {driver ? driver.vehicleType : "--"}
        </p>
        <p>
          <b>ETA:</b> {etaDisplay} seconds
        </p>

        <button
          className="btn"
          style={{ background: "red" }}
          onClick={onCancel}
        >
          Cancel Ride
        </button>
      </div>
    </div>
  );
}
