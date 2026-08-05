"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24">
      <div className="absolute inset-0 bg-grid-glow" />
      <div className="section relative grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-white/80">
            <Sparkles size={14} className="text-accent-500" />
            AI-powered route matching
          </span>

          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Share the route.
            <br />
            <span className="gradient-text">Split the ride.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg text-white/60">
            Publish your travel route, let our AI find riders heading the
            same way, and share the journey — not just a taxi. Real people,
            real routes, real time.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/search" className="btn-primary">
              Find a ride <ArrowRight size={18} />
            </Link>
            <Link href="/create-ride" className="btn-secondary">
              Publish your route
            </Link>
          </div>

          <div className="mt-12 flex gap-10">
            {[
              ["50K+", "Routes shared"],
              ["120K+", "Rides matched"],
              ["4.9/5", "Avg trust score"],
            ].map(([num, label]) => (
              <div key={label}>
                <p className="font-display text-2xl font-bold">{num}</p>
                <p className="text-sm text-white/50">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="card animate-floaty relative mx-auto max-w-md p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-white/70">AI Match Result</span>
              <span className="rounded-full bg-accent-500/20 px-3 py-1 text-xs font-semibold text-accent-500">
                90% match
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                <MapPin size={18} className="text-brand-500" />
                <div>
                  <p className="text-sm font-medium">Bopal → SG Highway</p>
                  <p className="text-xs text-white/50">Departs 8:30 AM · 2 seats left</p>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-brand-500/20 to-accent-500/20 p-3">
                <p className="text-xs text-white/70">
                  "Best match: 90% route overlap, 2 seats available."
                </p>
              </div>
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-ink-800 bg-gradient-to-br from-brand-500 to-accent-500"
                  />
                ))}
                <span className="text-xs text-white/50">Trust score 92</span>
              </div>
            </div>
          </div>

          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent-500/30 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
