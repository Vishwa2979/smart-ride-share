"use client";
import { useEffect, useState } from "react";
import { Star, ShieldCheck } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import api from "../../lib/api";

export default function ProfilePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get("/auth/me").then(({ data }) => setUser(data.user)).catch(console.error);
  }, []);

  if (!user) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <p className="section pt-40 text-white/50">Loading profile...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="section max-w-2xl pt-40">
        <div className="card p-8">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-xl font-bold text-ink-900">
              {user.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">{user.name}</h1>
              <p className="text-sm text-white/50">{user.email}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div className="rounded-xl bg-white/5 p-4">
              <p className="font-display text-xl font-bold">{user.trustScore}</p>
              <p className="text-xs text-white/50">Trust score</p>
            </div>
            <div className="rounded-xl bg-white/5 p-4">
              <p className="flex items-center justify-center gap-1 font-display text-xl font-bold">
                <Star size={16} className="text-yellow-400" /> {user.ratingsAvg || "—"}
              </p>
              <p className="text-xs text-white/50">{user.ratingsCount} reviews</p>
            </div>
            <div className="rounded-xl bg-white/5 p-4">
              <p className="font-display text-xl font-bold">{user.ridesCompleted}</p>
              <p className="text-xs text-white/50">Rides completed</p>
            </div>
          </div>

          {user.isDriverVerified && (
            <p className="mt-6 flex items-center gap-2 text-sm text-accent-500">
              <ShieldCheck size={16} /> Verified driver
            </p>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
