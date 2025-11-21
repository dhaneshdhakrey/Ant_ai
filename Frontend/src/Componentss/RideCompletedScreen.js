import React from "react";
import "./ui.css";

export default function RideCompletedScreen({ onNewRide }) {
  return (
    <div className="container">
      <div className="card">
        <h2>Ride Completed</h2>
        <p>Thank you for riding with us!</p>

        <button className="btn" onClick={onNewRide}>
          Book Another Ride
        </button>
      </div>
    </div>
  );
}
