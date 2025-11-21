const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const router = require("./Routes/Booking_routes");
const app = express();

// Enable CORS
app.use(
  cors({
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", router);

// Connect MongoDB
mongoose
  .connect("mongodb+srv://backend2:gammared@backend2.hip8o.mongodb.net/taxi_db")
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(5000, () => {
      console.log("🚀 Server running on http://localhost:5000");
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });
