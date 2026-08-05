const express = require("express");
const Ride = require("../models/Ride");
const { protect } = require("../middleware/auth");
const { haversineKm } = require("../utils/aiMatch");

const router = express.Router();

// @route  POST /api/rides  (create a ride - driver only, any logged-in user can be a driver)
router.post("/", protect, async (req, res) => {
  try {
    const { pickup, drop, date, time, seatsTotal, pricePerSeat, notes } = req.body;

    const ride = await Ride.create({
      driver: req.user._id,
      pickup,
      drop,
      date,
      time,
      seatsTotal,
      seatsAvailable: seatsTotal,
      pricePerSeat,
      notes,
    });

    const io = req.app.get("io");
    io.emit("ride:created", { rideId: ride._id });

    res.status(201).json({ ride });
  } catch (err) {
    res.status(500).json({ message: "Could not create ride", error: err.message });
  }
});

// @route  GET /api/rides/search?lat=&lng=&date=&time=&radiusKm=
// Simple filter search (not AI-ranked -- see /api/ai/match for ranked results)
router.get("/search", async (req, res) => {
  try {
    const { lat, lng, date, radiusKm = 15 } = req.query;

    const query = { status: "active", seatsAvailable: { $gt: 0 } };
    if (date) query.date = date;

    let rides = await Ride.find(query).populate(
      "driver",
      "name avatar trustScore ratingsAvg ratingsCount"
    );

    if (lat && lng) {
      const origin = { lat: Number(lat), lng: Number(lng) };
      rides = rides
        .map((r) => ({
          ...r.toObject(),
          distanceKm: Number(haversineKm(origin, r.pickup).toFixed(2)),
        }))
        .filter((r) => r.distanceKm <= Number(radiusKm))
        .sort((a, b) => a.distanceKm - b.distanceKm);
    }

    res.json({ rides });
  } catch (err) {
    res.status(500).json({ message: "Search failed", error: err.message });
  }
});

// @route  GET /api/rides/:id
router.get("/:id", async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id).populate(
      "driver",
      "name avatar trustScore ratingsAvg ratingsCount isDriverVerified"
    );
    if (!ride) return res.status(404).json({ message: "Ride not found" });
    res.json({ ride });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch ride", error: err.message });
  }
});

// @route  GET /api/rides/user/mine  (rides I created as driver)
router.get("/user/mine", protect, async (req, res) => {
  const rides = await Ride.find({ driver: req.user._id }).sort({ createdAt: -1 });
  res.json({ rides });
});

// @route  PATCH /api/rides/:id/cancel
router.patch("/:id/cancel", protect, async (req, res) => {
  const ride = await Ride.findById(req.params.id);
  if (!ride) return res.status(404).json({ message: "Ride not found" });
  if (String(ride.driver) !== String(req.user._id)) {
    return res.status(403).json({ message: "Not your ride" });
  }
  ride.status = "cancelled";
  await ride.save();

  req.app.get("io").emit("ride:cancelled", { rideId: ride._id });
  res.json({ ride });
});

module.exports = router;
