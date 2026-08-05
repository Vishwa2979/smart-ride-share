"use client";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import api from "../../lib/api";

export default function ReviewsPage() {
  const [userId, setUserId] = useState("");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user") || "null");
    if (stored?._id) {
      setUserId(stored._id);
      api.get(`/reviews/user/${stored._id}`).then(({ data }) => setReviews(data.reviews));
    }
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="section max-w-2xl pt-40">
        <h1 className="font-display text-4xl font-bold">Your reviews</h1>
        <p className="mt-2 text-white/60">What ride partners have said about you.</p>

        <div className="mt-8 space-y-4">
          {reviews.map((r) => (
            <div key={r._id} className="card p-5">
              <div className="flex items-center justify-between">
                <p className="font-medium">{r.reviewer?.name}</p>
                <div className="flex items-center gap-1 text-yellow-400">
                  {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
              </div>
              {r.comment && <p className="mt-2 text-sm text-white/60">{r.comment}</p>}
            </div>
          ))}
          {reviews.length === 0 && <p className="text-white/50">No reviews yet.</p>}
        </div>
      </section>
      <Footer />
    </main>
  );
}
