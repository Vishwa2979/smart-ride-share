"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { CheckCircle, Clock, XCircle } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import api from "../../../lib/api";

const icons = { pending: Clock, accepted: CheckCircle, rejected: XCircle };

export default function BookingStatusPage() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    // Fetch from /api/bookings/mine and find the matching one (or add a
    // dedicated GET /api/bookings/:id route on the backend as a next step).
    api.get("/bookings/mine").then(({ data }) => {
      setBooking(data.bookings.find((b) => b._id === id));
    });
  }, [id]);

  if (!booking) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <p className="section pt-40 text-white/50">Loading booking...</p>
      </main>
    );
  }

  const Icon = icons[booking.status] || Clock;

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="section max-w-lg pt-40 text-center">
        <div className="card p-10">
          <Icon size={48} className="mx-auto text-brand-400" />
          <h1 className="mt-4 font-display text-2xl font-bold capitalize">{booking.status}</h1>
          <p className="mt-2 text-white/60">
            {booking.ride?.pickup?.address} → {booking.ride?.drop?.address}
          </p>
          <p className="mt-1 text-sm text-white/50">{booking.seatsRequested} seat(s) requested</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
