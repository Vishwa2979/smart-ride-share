"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Calendar, Clock, Users, IndianRupee, FileText } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import api from "../../lib/api";

// NOTE: In production, geocode pickupText/dropText via your backend's
// /api geocode helper (Geoapify) to get {lat,lng} before submitting.
// For demo simplicity, this form accepts manual lat/lng too.
export default function CreateRidePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    pickupAddress: "",
    pickupLat: "",
    pickupLng: "",
    dropAddress: "",
    dropLat: "",
    dropLng: "",
    date: "",
    time: "",
    seatsTotal: 3,
    pricePerSeat: 100,
    notes: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/rides", {
        pickup: { address: form.pickupAddress, lat: Number(form.pickupLat), lng: Number(form.pickupLng) },
        drop: { address: form.dropAddress, lat: Number(form.dropLat), lng: Number(form.dropLng) },
        date: form.date,
        time: form.time,
        seatsTotal: Number(form.seatsTotal),
        pricePerSeat: Number(form.pricePerSeat),
        notes: form.notes,
      });
      router.push("/driver-dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to publish ride");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="section max-w-3xl pt-40">
        <h1 className="font-display text-4xl font-bold">
          Publish your <span className="gradient-text">route</span>
        </h1>
        <p className="mt-2 text-white/60">
          Tell riders where you're headed. AI matching will surface your ride to people going the same way.
        </p>

        <form onSubmit={handleSubmit} className="card mt-8 space-y-5 p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <Field icon={MapPin} label="Pickup address" value={form.pickupAddress}
              onChange={(v) => setForm({ ...form, pickupAddress: v })} />
            <Field icon={MapPin} label="Drop address" value={form.dropAddress}
              onChange={(v) => setForm({ ...form, dropAddress: v })} />
            <Field label="Pickup latitude" value={form.pickupLat}
              onChange={(v) => setForm({ ...form, pickupLat: v })} type="number" step="any" />
            <Field label="Pickup longitude" value={form.pickupLng}
              onChange={(v) => setForm({ ...form, pickupLng: v })} type="number" step="any" />
            <Field label="Drop latitude" value={form.dropLat}
              onChange={(v) => setForm({ ...form, dropLat: v })} type="number" step="any" />
            <Field label="Drop longitude" value={form.dropLng}
              onChange={(v) => setForm({ ...form, dropLng: v })} type="number" step="any" />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Field icon={Calendar} label="Date" value={form.date} type="date"
              onChange={(v) => setForm({ ...form, date: v })} />
            <Field icon={Clock} label="Time" value={form.time} type="time"
              onChange={(v) => setForm({ ...form, time: v })} />
            <Field icon={Users} label="Seats available" value={form.seatsTotal} type="number"
              onChange={(v) => setForm({ ...form, seatsTotal: v })} />
            <Field icon={IndianRupee} label="Price per seat" value={form.pricePerSeat} type="number"
              onChange={(v) => setForm({ ...form, pricePerSeat: v })} />
          </div>

          <div className="relative">
            <FileText className="absolute left-4 top-3.5 text-white/40" size={18} />
            <textarea
              placeholder="Route notes (e.g. via SG Highway, AC car, no smoking)"
              rows={3}
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm outline-none focus:border-brand-500"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Publishing..." : "Publish route"}
          </button>
        </form>
      </section>
      <Footer />
    </main>
  );
}

function Field({ icon: Icon, label, value, onChange, type = "text", step }) {
  return (
    <div className="relative">
      {Icon && <Icon className="absolute left-4 top-3.5 text-white/40" size={18} />}
      <input
        type={type}
        step={step}
        required
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border border-white/10 bg-white/5 py-3 ${Icon ? "pl-11" : "pl-4"} pr-4 text-sm outline-none focus:border-brand-500`}
      />
    </div>
  );
}
