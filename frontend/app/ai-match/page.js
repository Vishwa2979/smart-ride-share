"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, MapPin, Calendar, Clock } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import api from "../../lib/api";

export default function AIMatchPage() {
  const [form, setForm] = useState({
    pickupLat: "", pickupLng: "", dropLat: "", dropLng: "", date: "", time: "",
  });
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleMatch = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/ai/match", {
        pickup: { lat: Number(form.pickupLat), lng: Number(form.pickupLng) },
        drop: { lat: Number(form.dropLat), lng: Number(form.dropLng) },
        date: form.date,
        time: form.time,
      });
      setMatches(data.matches);
    } catch (err) {
      setError(err.response?.data?.message || "Matching failed — are you logged in?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="section pt-40">
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium">
          <Sparkles size={14} className="text-accent-500" /> AI Ride Matching
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold">
          Let AI find your <span className="gradient-text">best-matching ride</span>
        </h1>
        <p className="mt-2 text-white/60">
          Ranked by route overlap, distance, timing, and driver trust score.
        </p>

        <form onSubmit={handleMatch} className="card mt-8 grid gap-4 p-6 md:grid-cols-3">
          <input placeholder="Pickup lat" value={form.pickupLat}
            onChange={(e) => setForm({ ...form, pickupLat: e.target.value })}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-500" />
          <input placeholder="Pickup lng" value={form.pickupLng}
            onChange={(e) => setForm({ ...form, pickupLng: e.target.value })}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-500" />
          <input placeholder="Drop lat" value={form.dropLat}
            onChange={(e) => setForm({ ...form, dropLat: e.target.value })}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-500" />
          <input placeholder="Drop lng" value={form.dropLng}
            onChange={(e) => setForm({ ...form, dropLng: e.target.value })}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-500" />
          <input type="date" value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-500" />
          <input type="time" value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-500" />
          <button type="submit" disabled={loading} className="btn-primary md:col-span-3">
            {loading ? "Matching..." : "Find best matches"}
          </button>
        </form>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

        <div className="mt-10 space-y-4">
          {matches.map((m, i) => (
            <motion.div
              key={m.ride._id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="card flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-accent-500/15 px-3 py-1 text-xs font-semibold text-accent-500">
                    {m.score}% match
                  </span>
                  <span className="flex items-center gap-1 text-xs text-white/50">
                    <Calendar size={12} /> {m.ride.date}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-white/50">
                    <Clock size={12} /> {m.ride.time}
                  </span>
                </div>
                <p className="mt-2 flex items-center gap-2 font-medium">
                  <MapPin size={16} className="text-brand-400" />
                  {m.ride.pickup?.address} → {m.ride.drop?.address}
                </p>
                <p className="mt-2 text-sm italic text-white/60">"{m.summary}"</p>
              </div>
              <Link href={`/ride/${m.ride._id}`} className="btn-secondary shrink-0 !py-2 text-sm">
                View & request
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
