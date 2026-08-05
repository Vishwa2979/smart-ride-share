import Link from "next/link";
import { Navigation } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="section !py-0 flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2 font-display font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500">
            <Navigation size={16} className="text-ink-900" />
          </span>
          RoutePool
        </div>
        <p className="text-sm text-white/40">
          © {new Date().getFullYear()} RoutePool. Share the route, split the ride.
        </p>
        <div className="flex gap-6 text-sm text-white/50">
          <Link href="/search">Find rides</Link>
          <Link href="/create-ride">Publish route</Link>
          <Link href="/login">Log in</Link>
        </div>
      </div>
    </footer>
  );
}
