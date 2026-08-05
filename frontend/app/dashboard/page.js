"use client";
import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import api from "../../lib/api";

const statusColor = {
  pending: "bg-yellow-500/15 text-yellow-400",
  accepted: "bg-accent-500/15 text-accent-500",
  rejected: "bg-red-500/15 text-red-400",
  completed: "bg-brand-500/15 text-brand-300",
  cancelled: "bg-white/10 text-white/50",
};

export default function DashboardPage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get("/bookings/mine").then(({ data }) => setBookings(data.bookings)).catch(console.error);
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="section pt-40">
        <h1 className="font-display text-4xl font-bold">Your rides</h1>
        <p className="mt-2 text-white/60">All ride requests you've made, upcoming and past.</p>

        <div className="mt-8 space-y-4">
          {bookings.map((b) => (
            <div key={b._id} className="card flex flex-col justify-between gap-3 p-6 md:flex-row md:items-center">
              <div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor[b.status]}`}>
                  {b.status}
                </span>
                <p className="mt-2 flex items-center gap-2 font-medium">
                  <MapPin size={16} className="text-brand-400" />
                  {b.ride?.pickup?.address} → {b.ride?.drop?.address}
                </p>
                <div className="mt-1 flex gap-4 text-xs text-white/50">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {b.ride?.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {b.ride?.time}</span>
                  <span>{b.seatsRequested} seat(s)</span>
                </div>
              </div>
            </div>
          ))}
          {bookings.length === 0 && (
            <p className="text-white/50">No ride requests yet — head to Search or AI Match to find one.</p>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
