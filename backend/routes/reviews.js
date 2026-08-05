const express = require("express");
const Review = require("../models/Review");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

const router = express.Router();

// @route  POST /api/reviews
router.post("/", protect, async (req, res) => {
  try {
    const { rideId, revieweeId, rating, comment } = req.body;

    const review = await Review.create({
      ride: rideId,
      reviewer: req.user._id,
      reviewee: revieweeId,
      rating,
      comment,
    });

    // Recalculate reviewee's average rating + nudge trust score
    const stats = await Review.aggregate([
      { $match: { reviewee: review.reviewee } },
      { $group: { _id: "$reviewee", avg: { $avg: "$rating" }, count: { $sum: 1 } } },
    ]);

    if (stats.length) {
      const { avg, count } = stats[0];
      // Trust score = weighted blend of base 70 and rating performance (scaled to 0-100)
      const ratingComponent = (avg / 5) * 100;
      const newTrust = Math.round(0.4 * 70 + 0.6 * ratingComponent);

      await User.findByIdAndUpdate(review.reviewee, {
        ratingsAvg: Number(avg.toFixed(2)),
        ratingsCount: count,
        trustScore: Math.min(100, Math.max(0, newTrust)),
      });
    }

    res.status(201).json({ review });
  } catch (err) {
    res.status(500).json({ message: "Failed to submit review", error: err.message });
  }
});

// @route  GET /api/reviews/user/:userId
router.get("/user/:userId", async (req, res) => {
  const reviews = await Review.find({ reviewee: req.params.userId })
    .populate("reviewer", "name avatar")
    .sort({ createdAt: -1 });
  res.json({ reviews });
});

module.exports = router;
