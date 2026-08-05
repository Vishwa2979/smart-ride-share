const mongoose = require("mongoose");

// A simple point schema for lat/lng (used for map + AI distance matching)
const pointSchema = new mongoose.Schema(
  {
    address: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  { _id: false }
);

const rideSchema = new mongoose.Schema(
  {
    driver: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    pickup: { type: pointSchema, required: true },
    drop: { type: pointSchema, required: true },

    // Optional waypoints for route-overlap matching
    routePolyline: { type: String, default: "" }, // encoded polyline from Geoapify routing

    date: { type: String, required: true }, // "2026-08-12"
    time: { type: String, required: true }, // "08:30"

    seatsTotal: { type: Number, required: true, min: 1 },
    seatsAvailable: { type: Number, required: true },

    pricePerSeat: { type: Number, required: true, min: 0 },

    notes: { type: String, default: "" },

    status: {
      type: String,
      enum: ["active", "full", "completed", "cancelled"],
      default: "active",
    },
  },
  { timestamps: true }
);

rideSchema.index({ "pickup.lat": 1, "pickup.lng": 1 });
rideSchema.index({ date: 1, time: 1 });

module.exports = mongoose.model("Ride", rideSchema);
