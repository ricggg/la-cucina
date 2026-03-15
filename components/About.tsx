"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ChefHat, Leaf, Wine, Award } from "lucide-react";

const highlights = [
  {
    icon: ChefHat,
    title: "Master Chefs",
    description: "Our chefs trained in Italy bring decades of authentic culinary expertise.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "Locally sourced, organic produce delivered daily from partner farms.",
  },
  {
    icon: Wine,
    title: "Fine Wines",
    description: "Curated selection of 200+ Italian wines handpicked by our sommelier.",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Voted Best Italian Restaurant 3 years running by City Food Awards.",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative bg-white">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/10">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop"
                alt="Chef preparing food"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
            </div>
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 sm:right-8 bg-white rounded-xl shadow-xl p-4 sm:p-5 border border-stone-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-brand flex items-center justify-center">
                  <span className="text-white font-bold text-lg">25</span>
                </div>
                <div>
                  <p className="font-bold text-stone-900 text-lg">Years</p>
                  <p className="text-sm text-stone-500">of Excellence</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 text-brand-600 text-sm font-semibold mb-6">
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-stone-900 leading-tight">
              A Tradition of
              <br />
              <span className="text-gradient">Italian Excellence</span>
            </h2>
            <p className="mt-6 text-lg text-stone-600 leading-relaxed">
              Founded in 1999 by Chef Marco Rossi, La Cucina was born from a
              simple dream — to bring the authentic flavors of Tuscany to our
              community. Every dish we serve carries the warmth and passion of
              Italian home cooking.
            </p>
            <p className="mt-4 text-lg text-stone-600 leading-relaxed">
              From our handmade pasta to our wood-fired pizzas, we use only the
              finest ingredients, many imported directly from Italy, to create
              an unforgettable dining experience.
            </p>

            {/* Highlights grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-11 h-11 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900">
                      {item.title}
                    </h4>
                    <p className="text-sm text-stone-500 mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}