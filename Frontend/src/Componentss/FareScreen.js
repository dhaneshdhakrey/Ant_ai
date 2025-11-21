import React from "react";
import "./ui.css";

export default function FareScreen({ fare, onConfirm, onCancel }) {
  console.log("🚖 FARE SCREEN DATA:", fare, onConfirm, onCancel);
  return (
    <div className="container">
      <div className="card">
        <h2>Ride Fare Estimate</h2>

        <p>
          <b>Vehicle:</b> {fare.vehicleType}
        </p>
        <p>
          <b>Distance:</b> {fare.distance} km
        </p>
        <p>
          <b>Base Fare:</b> ₹{fare.baseFare}
        </p>
        <p>
          <b>Surge Fare:</b> ₹{fare.surgeFare}
        </p>
        <h3>
          <b>Total Fare:</b> ₹{fare.totalFare}
        </h3>

        <button className="btn" onClick={onConfirm}>
          Confirm Ride
        </button>

        <button className="btn cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
