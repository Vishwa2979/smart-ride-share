const axios = require("axios");

/**
 * Geoapify free tier (3000 requests/day, no credit card):
 * https://www.geoapify.com/
 *
 * Converts a free-text address into { lat, lng, formatted }.
 */
async function geocodeAddress(text) {
  const url = "https://api.geoapify.com/v1/geocode/search";
  const resp = await axios.get(url, {
    params: { text, apiKey: process.env.GEOAPIFY_API_KEY, limit: 1 },
  });

  const feature = resp.data?.features?.[0];
  if (!feature) throw new Error("Address not found");

  const [lng, lat] = feature.geometry.coordinates;
  return { lat, lng, formatted: feature.properties.formatted };
}

/**
 * Gets a driving route (for showing on map + computing route polyline)
 * between two points using Geoapify Routing API (also free tier).
 */
async function getRoute(pickup, drop) {
  const url = "https://api.geoapify.com/v1/routing";
  const resp = await axios.get(url, {
    params: {
      waypoints: `${pickup.lat},${pickup.lng}|${drop.lat},${drop.lng}`,
      mode: "drive",
      apiKey: process.env.GEOAPIFY_API_KEY,
    },
  });
  return resp.data;
}

module.exports = { geocodeAddress, getRoute };
