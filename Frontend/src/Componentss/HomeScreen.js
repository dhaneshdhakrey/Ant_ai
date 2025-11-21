import React, { useState } from "react";
import "./ui.css";

export default function HomeScreen({ onBook }) {
  const [destination, setDestination] = useState("");
  const [vehicle, setVehicle] = useState("car");

  const book = () => {
    onBook({
      destination,
      vehicle,
    });
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Book a Ride</h2>

        <label>Select Vehicle</label>
        <select
          className="input"
          value={vehicle}
          onChange={(e) => setVehicle(e.target.value)}
        >
          <option value="car">Car</option>
          <option value="bike">Bike</option>
          <option value="auto">Auto</option>
        </select>

        <input
          className="input"
          type="text"
          value={destination}
          placeholder="Enter destination"
          onChange={(e) => setDestination(e.target.value)}
        />

        <button className="btn" onClick={book} disabled={!destination}>
          Book Ride
        </button>
      </div>
    </div>
  );
}
