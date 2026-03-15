"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Navigation } from "lucide-react";

export default function Map() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="map" className="relative bg-white" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 text-brand-600 text-sm font-semibold mb-6">
            Find Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900">
            Visit <span className="text-gradient">La Cucina</span>
          </h2>
          <p className="mt-3 text-lg text-stone-500">
            123 Main Street, Downtown • Free parking available
          </p>
          <a
            href="https://maps.google.com/?q=Times+Square+New+York"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-brand-600 font-semibold hover:text-brand-700 transition-colors"
          >
            <Navigation className="w-4 h-4" />
            Get Directions
          </a>
        </div>

        {/* Google Maps Embed */}
        <div className="w-full h-[400px] sm:h-[500px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648750455!2d-73.98784368459449!3d40.75797597932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1635000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="La Cucina Restaurant Location"
            className="grayscale-[30%] contrast-[1.1]"
          />
        </div>
      </motion.div>
    </section>
  );
}