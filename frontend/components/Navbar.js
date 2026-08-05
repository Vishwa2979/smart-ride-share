"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Navigation } from "lucide-react";

const links = [
  { href: "/search", label: "Find a Ride" },
  { href: "/create-ride", label: "Publish a Route" },
  { href: "/ai-match", label: "AI Match" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full">
      <nav className="glass mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-full px-6 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500">
            <Navigation size={18} className="text-ink-900" />
          </span>
          RoutePool
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="text-sm font-medium text-white/80 hover:text-white">
            Log in
          </Link>
          <Link href="/signup" className="btn-primary !px-5 !py-2 text-sm">
            Get started
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="glass mx-4 mt-2 flex flex-col gap-4 rounded-2xl p-6 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-white/80">
              {l.label}
            </Link>
          ))}
          <div className="flex gap-3 pt-2">
            <Link href="/login" className="btn-secondary flex-1 text-sm">
              Log in
            </Link>
            <Link href="/signup" className="btn-primary flex-1 text-sm">
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
