"use client";
import { motion } from "framer-motion";
import { Route, Brain, ShieldCheck, Bell, Users, Star } from "lucide-react";

const features = [
  {
    icon: Route,
    title: "Publish Your Route",
    desc: "Enter pickup, drop, date, time, seats and notes — your route becomes discoverable to riders going the same way.",
  },
  {
    icon: Brain,
    title: "AI Ride Matching",
    desc: "Our engine ranks rides by route overlap, distance, timing and trust score — so the best match always surfaces first.",
  },
  {
    icon: Bell,
    title: "Real-Time Requests",
    desc: "Get instant notifications when someone requests to join, and when a driver accepts or updates your ride.",
  },
  {
    icon: ShieldCheck,
    title: "Trust Score",
    desc: "Every user builds a trust score from ratings and completed rides, so you always know who you're riding with.",
  },
  {
    icon: Users,
    title: "Driver & Rider Dashboards",
    desc: "Manage upcoming rides, incoming requests, and ride history from clean, dedicated dashboards.",
  },
  {
    icon: Star,
    title: "Ratings & Reviews",
    desc: "Rate your ride partners after every trip to keep the community safe, reliable and high-trust.",
  },
];

export default function Features() {
  return (
    <section className="section">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-4xl font-bold">
          Built for how people actually <span className="gradient-text">travel together</span>
        </h2>
        <p className="mt-4 text-white/60">
          Not a taxi dispatch. A smarter way for people already going the same
          direction to share the trip.
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card group p-6 transition-colors hover:border-brand-500/40"
          >
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-500/20 text-brand-300 transition-transform group-hover:scale-110">
              <f.icon size={22} />
            </div>
            <h3 className="font-display text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-white/60">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
