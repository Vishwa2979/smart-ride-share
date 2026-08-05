const express = require("express");
const Ride = require("../models/Ride");
const { rankRides, generateMatchSummary } = require("../utils/aiMatch");
const { protect } = require("../middleware/auth");

const router = express.Router();

// @route  POST /api/ai/match
// body: { pickup: {lat,lng}, drop: {lat,lng}, date, time }
// Returns rides ranked by AI matching score with human-readable summaries.
router.post("/match", protect, async (req, res) => {
  try {
    const { pickup, drop, date, time } = req.body;
    if (!pickup || !drop || !date || !time) {
      return res.status(400).json({ message: "pickup, drop, date and time are required" });
    }

    const candidates = await Ride.find({
      status: "active",
      seatsAvailable: { $gt: 0 },
      date,
    }).populate("driver", "name avatar trustScore ratingsAvg ratingsCount");

    const ranked = rankRides({ pickup, drop, time }, candidates);
    const top = ranked.slice(0, 10);

    // Generate AI summaries in parallel (falls back to template if no API key)
    const withSummaries = await Promise.all(
      top.map(async (m) => ({
        ride: m.ride,
        score: m.finalScore,
        breakdown: m.scoreBreakdown,
        summary: await generateMatchSummary(m),
      }))
    );

    res.json({ matches: withSummaries });
  } catch (err) {
    res.status(500).json({ message: "AI matching failed", error: err.message });
  }
});

module.exports = router;
