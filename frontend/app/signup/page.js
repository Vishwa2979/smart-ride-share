"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navigation, Mail, Lock, User, Phone } from "lucide-react";
import api from "../../lib/api";
import { connectSocket } from "../../lib/socket";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/signup", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      connectSocket(data.user._id);
      router.push("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: "name", type: "text", placeholder: "Full name", icon: User },
    { key: "email", type: "email", placeholder: "Email address", icon: Mail },
    { key: "phone", type: "tel", placeholder: "Phone number", icon: Phone },
    { key: "password", type: "password", placeholder: "Password (6+ chars)", icon: Lock },
  ];

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-grid-glow px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="card w-full max-w-md p-8"
      >
        <Link href="/" className="mb-8 flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500">
            <Navigation size={18} className="text-ink-900" />
          </span>
          RoutePool
        </Link>

        <h1 className="font-display text-2xl font-bold">Create your account</h1>
        <p className="mt-1 text-sm text-white/50">Start sharing routes and splitting rides today.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {fields.map(({ key, type, placeholder, icon: Icon }) => (
            <div className="relative" key={key}>
              <Icon className="absolute left-4 top-3.5 text-white/40" size={18} />
              <input
                type={type}
                required={key !== "phone"}
                placeholder={placeholder}
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm outline-none focus:border-brand-500"
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              />
            </div>
          ))}

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/50">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-brand-300">
            Log in
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
