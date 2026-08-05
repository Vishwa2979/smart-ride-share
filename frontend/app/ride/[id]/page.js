"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { MapPin, Calendar, Clock, Star, Users } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import api from "../../../lib/api";

export default function RideDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [ride, setRide] = useState(null);
  const [seats, setSeats] = useState(1);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    api.get(`/rides/${id}`).then(({ data }) => setRide(data.ride)).catch(console.error);
  }, [id]);

  const handleRequest = async () => {
    setStatus("");
    try {
      await api.post("/bookings", { rideId: id, seatsRequested: Number(seats), message });
      setStatus("Request sent! You'll be notified when the driver responds.");
    } catch (err) {
      setStatus(err.response?.data?.message || "Failed to send request");
    }
  };

  if (!ride) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <p className="section pt-40 text-white/50">Loading ride...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="section max-w-3xl pt-40">
        <div className="card p-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
            <span className="flex items-center gap-1"><Calendar size={14} /> {ride.date}</span>
            <span className="flex items-center gap-1"><Clock size={14} /> {ride.time}</span>
            <span className="flex items-center gap-1"><Users size={14} /> {ride.seatsAvailable} seats left</span>
          </div>

          <h1 className="mt-4 flex items-center gap-2 font-display text-2xl font-bold">
            <MapPin size={20} className="text-brand-400" />
            {ride.pickup?.address} → {ride.drop?.address}
          </h1>

          {ride.notes && <p className="mt-3 text-white/60">{ride.notes}</p>}

          <div className="mt-6 flex items-center justify-between rounded-xl bg-white/5 p-4">
            <div>
              <p className="font-medium">{ride.driver?.name}</p>
              <p className="flex items-center gap-1 text-xs text-white/50">
                <Star size={12} className="text-yellow-400" /> Trust score {ride.driver?.trustScore}/100
                {ride.driver?.ratingsCount > 0 && ` · ${ride.driver.ratingsAvg}★ (${ride.driver.ratingsCount})`}
              </p>
            </div>
            <p className="font-display text-xl font-bold">₹{ride.pricePerSeat}<span className="text-sm text-white/50">/seat</span></p>
          </div>

          <div className="mt-8 space-y-3">
            <label className="text-sm text-white/60">Seats to request</label>
            <input type="number" min={1} max={ride.seatsAvailable} value={seats}
              onChange={(e) => setSeats(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-500" />
            <textarea placeholder="Optional message to the driver" rows={3} value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-500" />
            <button onClick={handleRequest} className="btn-primary w-full">Request to join</button>
            {status && <p className="text-sm text-white/60">{status}</p>}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
