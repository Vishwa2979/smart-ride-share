"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, X, Plus } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import api from "../../lib/api";

export default function DriverDashboardPage() {
  const [rides, setRides] = useState([]);
  const [requests, setRequests] = useState([]);

  const load = () => {
    api.get("/rides/user/mine").then(({ data }) => setRides(data.rides)).catch(console.error);
    api.get("/bookings/requests").then(({ data }) => setRequests(data.bookings)).catch(console.error);
  };

  useEffect(load, []);

  const respond = async (bookingId, action) => {
    await api.patch(`/bookings/${bookingId}/respond`, { action });
    load();
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="section pt-40">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-4xl font-bold">Driver dashboard</h1>
            <p className="mt-2 text-white/60">Manage your published routes and respond to join requests.</p>
          </div>
          <Link href="/create-ride" className="btn-primary"><Plus size={18} /> New route</Link>
        </div>

        <h2 className="mt-12 font-display text-xl font-semibold">Incoming requests</h2>
        <div className="mt-4 space-y-4">
          {requests.filter((r) => r.status === "pending").map((r) => (
            <div key={r._id} className="card flex flex-col justify-between gap-3 p-6 md:flex-row md:items-center">
              <div>
                <p className="font-medium">{r.rider?.name} wants {r.seatsRequested} seat(s)</p>
                <p className="text-xs text-white/50">
                  {r.ride?.pickup?.address} → {r.ride?.drop?.address} · {r.ride?.date} {r.ride?.time}
                </p>
                {r.message && <p className="mt-1 text-sm italic text-white/50">"{r.message}"</p>}
              </div>
              <div className="flex gap-2">
                <button onClick={() => respond(r._id, "accepted")} className="btn-primary !py-2 text-sm"><Check size={16} /> Accept</button>
                <button onClick={() => respond(r._id, "rejected")} className="btn-secondary !py-2 text-sm"><X size={16} /> Reject</button>
              </div>
            </div>
          ))}
          {requests.filter((r) => r.status === "pending").length === 0 && (
            <p className="text-white/50">No pending requests right now.</p>
          )}
        </div>

        <h2 className="mt-12 font-display text-xl font-semibold">Your published routes</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {rides.map((ride) => (
            <div key={ride._id} className="card p-5">
              <p className="font-medium">{ride.pickup?.address} → {ride.drop?.address}</p>
              <p className="text-xs text-white/50">{ride.date} · {ride.time} · {ride.seatsAvailable}/{ride.seatsTotal} seats left</p>
              <span className="mt-2 inline-block rounded-full bg-white/10 px-3 py-1 text-xs">{ride.status}</span>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
