"use client";
import { ShieldAlert, Users, Car, Star } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

// This page assumes an authenticated admin (role: "admin" in the User model).
// Wire it up to admin-only backend endpoints (e.g. GET /api/admin/stats,
// GET /api/admin/users, GET /api/admin/rides) as you extend the backend —
// the routes/auth.js `adminOnly` middleware is already provided for this.
export default function AdminDashboardPage() {
  const stats = [
    { icon: Users, label: "Total users", value: "—" },
    { icon: Car, label: "Active rides", value: "—" },
    { icon: Star, label: "Avg trust score", value: "—" },
    { icon: ShieldAlert, label: "Flagged reports", value: "—" },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="section pt-40">
        <h1 className="font-display text-4xl font-bold">Admin dashboard</h1>
        <p className="mt-2 text-white/60">
          Platform overview. Connect this page to admin-only API endpoints for live data.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="card p-6">
              <s.icon className="text-brand-400" size={22} />
              <p className="mt-4 font-display text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-white/50">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
