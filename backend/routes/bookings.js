const express = require("express");
const Booking = require("../models/Booking");
const Ride = require("../models/Ride");
const { protect } = require("../middleware/auth");

const router = express.Router();

// @route  POST /api/bookings  (rider requests to join a ride)
router.post("/", protect, async (req, res) => {
  try {
    const { rideId, seatsRequested = 1, message = "" } = req.body;
    const ride = await Ride.findById(rideId);
    if (!ride) return res.status(404).json({ message: "Ride not found" });
    if (ride.seatsAvailable < seatsRequested) {
      return res.status(400).json({ message: "Not enough seats available" });
    }
    if (String(ride.driver) === String(req.user._id)) {
      return res.status(400).json({ message: "You can't book your own ride" });
    }

    const booking = await Booking.create({
      ride: ride._id,
      rider: req.user._id,
      driver: ride.driver,
      seatsRequested,
      message,
    });

    // Notify the driver in real time
    const io = req.app.get("io");
    io.to(`user:${ride.driver}`).emit("booking:requested", {
      bookingId: booking._id,
      rideId: ride._id,
      riderName: req.user.name,
      seatsRequested,
    });

    res.status(201).json({ booking });
  } catch (err) {
    res.status(500).json({ message: "Booking request failed", error: err.message });
  }
});

// @route  PATCH /api/bookings/:id/respond   body: { action: "accepted" | "rejected" }
router.patch("/:id/respond", protect, async (req, res) => {
  try {
    const { action } = req.body; // "accepted" | "rejected"
    const booking = await Booking.findById(req.params.id).populate("ride");
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (String(booking.driver) !== String(req.user._id)) {
      return res.status(403).json({ message: "Not authorized to respond to this booking" });
    }
    if (!["accepted", "rejected"].includes(action)) {
      return res.status(400).json({ message: "Invalid action" });
    }

    booking.status = action;
    await booking.save();

    if (action === "accepted") {
      const ride = await Ride.findById(booking.ride._id);
      ride.seatsAvailable = Math.max(0, ride.seatsAvailable - booking.seatsRequested);
      if (ride.seatsAvailable === 0) ride.status = "full";
      await ride.save();
    }

    const io = req.app.get("io");
    io.to(`user:${booking.rider}`).emit("booking:updated", {
      bookingId: booking._id,
      status: booking.status,
    });

    res.json({ booking });
  } catch (err) {
    res.status(500).json({ message: "Failed to respond", error: err.message });
  }
});

// @route  GET /api/bookings/mine  (as rider)
router.get("/mine", protect, async (req, res) => {
  const bookings = await Booking.find({ rider: req.user._id })
    .populate("ride")
    .sort({ createdAt: -1 });
  res.json({ bookings });
});

// @route  GET /api/bookings/requests  (as driver - incoming requests)
router.get("/requests", protect, async (req, res) => {
  const bookings = await Booking.find({ driver: req.user._id })
    .populate("ride")
    .populate("rider", "name avatar trustScore")
    .sort({ createdAt: -1 });
  res.json({ bookings });
});

module.exports = router;
