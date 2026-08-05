/**
 * AI Ride Matching Engine
 * ------------------------
 * This scores candidate rides against a rider's search request using:
 *  - route similarity (pickup + drop proximity)
 *  - distance from rider's desired pickup point
 *  - timing closeness
 *  - driver trust score
 *
 * It does NOT require a paid AI API to rank rides — ranking is deterministic
 * math (fast, free, explainable). We optionally call a free LLM (Gemini) ONLY
 * to turn the score into a friendly one-line human summary, e.g.
 * "Best match: 90% route overlap, 2 seats available."
 * If no Gemini key is set, we generate the summary with a template instead,
 * so the feature always works even with zero API keys configured.
 */

const axios = require("axios");

// Haversine distance in km between two lat/lng points
function haversineKm(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Convert a km distance into a 0-100 "closeness" score (closer = higher)
function distanceScore(km, maxKm = 10) {
  if (km >= maxKm) return 0;
  return Math.round((1 - km / maxKm) * 100);
}

// Convert time difference in minutes into a 0-100 "closeness" score
function timeScore(riderTime, rideTime, maxMinutes = 60) {
  const [rh, rm] = riderTime.split(":").map(Number);
  const [ph, pm] = rideTime.split(":").map(Number);
  const diff = Math.abs(rh * 60 + rm - (ph * 60 + pm));
  if (diff >= maxMinutes) return 0;
  return Math.round((1 - diff / maxMinutes) * 100);
}

/**
 * Route similarity: how well pickup+drop of the ride overlaps with the
 * rider's desired pickup+drop. Weighted average of pickup closeness and
 * drop closeness (both matter for "same direction" trips).
 */
function routeSimilarity(riderPickup, riderDrop, ride) {
  const pickupKm = haversineKm(riderPickup, ride.pickup);
  const dropKm = haversineKm(riderDrop, ride.drop);

  const pickupScore = distanceScore(pickupKm, 8);
  const dropScore = distanceScore(dropKm, 8);

  return {
    pickupKm: Number(pickupKm.toFixed(2)),
    dropKm: Number(dropKm.toFixed(2)),
    overlapPercent: Math.round(pickupScore * 0.5 + dropScore * 0.5),
  };
}

/**
 * Main scoring function. Returns ranked list with explainable sub-scores.
 * weights sum to 1.0 and can be tuned.
 */
function rankRides(searchRequest, candidateRides) {
  const weights = { route: 0.4, distance: 0.2, timing: 0.2, trust: 0.2 };

  const scored = candidateRides.map((ride) => {
    const { overlapPercent, pickupKm, dropKm } = routeSimilarity(
      searchRequest.pickup,
      searchRequest.drop,
      ride
    );

    const distScore = distanceScore(pickupKm, 8);
    const timeScoreVal = timeScore(searchRequest.time, ride.time);
    const trustScoreVal = ride.driver?.trustScore ?? 70;

    const finalScore = Math.round(
      overlapPercent * weights.route +
        distScore * weights.distance +
        timeScoreVal * weights.timing +
        trustScoreVal * weights.trust
    );

    return {
      ride,
      scoreBreakdown: {
        routeOverlapPercent: overlapPercent,
        distanceKm: pickupKm,
        dropDistanceKm: dropKm,
        timingScore: timeScoreVal,
        trustScore: trustScoreVal,
      },
      finalScore,
    };
  });

  return scored.sort((a, b) => b.finalScore - a.finalScore);
}

/**
 * Generates a short human summary for a match.
 * Tries Gemini free tier if GEMINI_API_KEY is set; falls back to a
 * template-based summary otherwise (always works, zero cost).
 */
async function generateMatchSummary(match) {
  const { routeOverlapPercent, timingScore, trustScore } = match.scoreBreakdown;
  const seats = match.ride.seatsAvailable;

  const templateSummary = `Best match: ${routeOverlapPercent}% route overlap, ${seats} seat${
    seats === 1 ? "" : "s"
  } available, driver trust score ${trustScore}/100.`;

  if (!process.env.GEMINI_API_KEY) {
    return templateSummary;
  }

  try {
    const prompt = `Write ONE short, friendly sentence (max 20 words) summarizing this ride match for a rideshare app user. Route overlap: ${routeOverlapPercent}%. Seats available: ${seats}. Timing closeness score: ${timingScore}/100. Driver trust score: ${trustScore}/100. Do not use markdown.`;

    const resp = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
      },
      { timeout: 8000 }
    );

    const text =
      resp.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return text || templateSummary;
  } catch (err) {
    // If the free-tier API fails or rate-limits, silently fall back.
    return templateSummary;
  }
}

module.exports = { rankRides, generateMatchSummary, haversineKm };
