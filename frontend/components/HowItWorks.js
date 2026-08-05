"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const steps = [
  { n: "01", title: "Publish or search", desc: "Post your route as a driver, or search for rides going your way as a rider." },
  { n: "02", title: "Get AI-ranked matches", desc: "We score every route by overlap, distance, timing and trust — instantly." },
  { n: "03", title: "Request to join", desc: "Send a request; the driver accepts or declines, and you're notified live." },
  { n: "04", title: "Ride & review", desc: "Travel together, then rate each other to keep the community trustworthy." },
];

export function HowItWorks() {
  return (
    <section className="section">
      <h2 className="text-center font-display text-4xl font-bold">
        How <span className="gradient-text">RoutePool</span> works
      </h2>

      <div className="mt-16 grid gap-8 md:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative"
          >
            <span className="font-display text-5xl font-extrabold text-white/10">{s.n}</span>
            <h3 className="mt-2 font-display text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-white/60">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="section">
      <div className="card relative overflow-hidden bg-gradient-to-br from-brand-700 to-ink-800 p-12 text-center">
        <div className="absolute inset-0 bg-grid-glow opacity-60" />
        <div className="relative">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Your next ride partner is already on your route.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Join thousands of commuters splitting routes, saving money, and
            traveling smarter.
          </p>
          <Link href="/signup" className="btn-primary mt-8">
            Create your free account <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
