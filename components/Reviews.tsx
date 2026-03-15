"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    quote:
      "The best Italian food outside of Italy. The truffle tagliatelle is absolutely divine. We come here every anniversary.",
    name: "Jennifer & Michael",
    detail: "Regular guests for 5 years",
    rating: 5,
    avatar: "JM",
    gradient: "from-rose-400 to-pink-500",
  },
  {
    quote:
      "Chef Marco personally came to our table to explain the dishes. That level of care is what makes La Cucina special.",
    name: "David Thompson",
    detail: "Food Critic, City Herald",
    rating: 5,
    avatar: "DT",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    quote:
      "We hosted our daughter's wedding reception here. The food, service, and atmosphere were absolutely flawless.",
    name: "Patricia Williams",
    detail: "Private event host",
    rating: 5,
    avatar: "PW",
    gradient: "from-emerald-400 to-green-500",
  },
  {
    quote:
      "As someone from Naples, I can say this is the most authentic pizza I've found in this country. Perfetto!",
    name: "Roberto Esposito",
    detail: "Guest from Italy",
    rating: 5,
    avatar: "RE",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    quote:
      "The wine pairing dinner was an unforgettable experience. Each course was perfectly matched. Already booked the next one.",
    name: "Sarah & James Miller",
    detail: "Wine club members",
    rating: 5,
    avatar: "SM",
    gradient: "from-purple-400 to-violet-500",
  },
  {
    quote:
      "From the warm greeting at the door to the complimentary dessert, every detail shows they truly care about their guests.",
    name: "Amanda Chen",
    detail: "Local food blogger",
    rating: 5,
    avatar: "AC",
    gradient: "from-teal-400 to-cyan-500",
  },
];

export default function Reviews() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="reviews" className="section-padding relative bg-white">
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 text-brand-600 text-sm font-semibold mb-6">
            Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-stone-900">
            What Our <span className="text-gradient">Guests</span> Say
          </h2>
          <p className="mt-4 text-lg text-stone-500 max-w-2xl mx-auto">
            Don&apos;t just take our word for it — hear from the people who dine
            with us.
          </p>

          {/* Overall rating */}
          <div className="mt-8 inline-flex items-center gap-4 px-6 py-3 rounded-full bg-stone-50 border border-stone-100">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-amber-400 fill-amber-400"
                />
              ))}
            </div>
            <span className="text-stone-900 font-bold">4.9</span>
            <span className="text-stone-400 text-sm">from 500+ reviews</span>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card p-6 sm:p-8 relative"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-brand-200 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              <p className="text-stone-600 leading-relaxed mb-6">
                &ldquo;{review.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3 mt-auto">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.gradient} flex items-center justify-center text-xs font-bold text-white`}
                >
                  {review.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-900">
                    {review.name}
                  </p>
                  <p className="text-xs text-stone-400">{review.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}