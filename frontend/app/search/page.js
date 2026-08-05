"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, MapPin, Calendar, Star } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import api from "../../lib/api";

export default function SearchPage() {
  const [pickup, setPickup] = useState("");
  const [date, setDate] = useState("");
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  // NOTE: to geocode `pickup` text into lat/lng, call your backend which
  // wraps Geoapify (see backend/utils/geocode.js: geocodeAddress()).
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    try {
      const { data } = await api.get("/rides/search", { params: { date } });
      setRides(data.rides);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="section pt-40">
        <h1 className="font-display text-4xl font-bold">
          Find a <span className="gradient-text">ride on your route</span>
        </h1>
        <p className="mt-2 text-white/60">Search by location and date to see matching shared rides.</p>

        <form onSubmit={handleSearch} className="card mt-8 flex flex-col gap-4 p-6 md:flex-row">
          <div className="relative flex-1">
            <MapPin className="absolute left-4 top-3.5 text-white/40" size={18} />
            <input
              placeholder="Pickup location"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm outline-none focus:border-brand-500"
            />
          </div>
          <div className="relative md:w-56">
            <Calendar className="absolute left-4 top-3.5 text-white/40" size={18} />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm outline-none focus:border-brand-500"
            />
          </div>
          <button type="submit" className="btn-primary">
            <Search size={18} /> Search
          </button>
        </form>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rides.map((ride, i) => (
            <motion.div
              key={ride._id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/50">
                  {ride.date} · {ride.time}
                </span>
                <span className="rounded-full bg-accent-500/15 px-2.5 py-1 text-xs font-semibold text-accent-500">
                  ₹{ride.pricePerSeat}/seat
                </span>
              </div>
              <p className="mt-3 font-medium">{ride.pickup?.address}</p>
              <p className="text-sm text-white/50">→ {ride.drop?.address}</p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-white/60">
                  <Star size={14} className="text-yellow-400" />
                  {ride.driver?.trustScore ?? 70}/100 trust
                </div>
                <span className="text-xs text-white/50">{ride.seatsAvailable} seats left</span>
              </div>
              <Link href={`/ride/${ride._id}`} className="btn-secondary mt-4 w-full !py-2 text-sm">
                View details
              </Link>
            </motion.div>
          ))}
        </div>

        {searched && !loading && rides.length === 0 && (
          <p className="mt-12 text-center text-white/50">
            No rides found for that search. Try the AI Match page for smarter suggestions.
          </p>
        )}
      </section>
      <Footer />
    </main>
  );
}
