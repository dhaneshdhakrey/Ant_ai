import React from "react";
import "./Button.css";

export default function LogLangLotButton() {
  const [status, setStatus] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleClick = () => {
    const lang = navigator?.language || "unknown";

    if (navigator && navigator.geolocation) {
      setLoading(true); // 🔥 start loading spinner
      setStatus("Requesting location...");

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lot = position.coords.longitude;
          const accuracy = position.coords.accuracy;

          console.log({
            lang,
            lat,
            lot,
            accuracy,
          });

          setStatus(
            `Logged { lang: ${lang}, lat: ${lat}, lot: ${lot}, accuracy: ${accuracy} }`
          );

          setTimeout(() => {
            setLoading(false);
          }, 1200); // 1.2 seconds delay   // 🔥 stop loading spinner
        },
        () => {
          console.log({
            lang,
            lat: null,
            lot: null,
            accuracy: null,
          });

          setStatus("Could not get location — all values are null");
          setLoading(false); // 🔥 stop loading spinner
        },
        { timeout: 5000 }
      );
    } else {
      console.log({
        lang,
        lat: null,
        lot: null,
        accuracy: null,
      });

      setStatus("Geolocation not supported");
    }
  };
  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Log lang & lot</h1>

        <p className="text">
          Click the button to log <code>lang</code> (browser language) &{" "}
          <code>lot</code> (longitude) to <code>console.log</code>.
        </p>

        {/* 🔥 Show loading OR button */}
        {loading ? (
          <h1 style={{ color: "red", fontSize: "40px" }}>LOADING…</h1>
        ) : (
          <button onClick={handleClick} className="btn">
            Log lang & lot
          </button>
        )}
        <div className="status-box">{status || "idle"}</div>

        <p className="note">
          Note: Browser may ask for location permission. If denied, lot = null.
        </p>
      </div>
    </div>
  );
}
