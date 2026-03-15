"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Check,
  Instagram,
  Facebook,
} from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@lacucina.com",
    href: "mailto:hello@lacucina.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "123 Main Street, Downtown",
    href: "#map",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon-Sun: 11 AM — 11 PM",
    href: null,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 text-brand-600 text-sm font-semibold mb-6">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-stone-900">
            Reserve Your <span className="text-gradient">Table</span>
          </h2>
          <p className="mt-4 text-lg text-stone-500 max-w-2xl mx-auto">
            Book a reservation, plan a private event, or simply get in touch.
            We&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="card p-6 sm:p-8 lg:p-10">
              <h3 className="text-2xl font-bold font-serif text-stone-900 mb-6">
                Make a Reservation
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full gradient-brand flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-stone-900">
                    Reservation Received!
                  </h4>
                  <p className="text-stone-500 mt-2">
                    We&apos;ll confirm your booking within 2 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Doe"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 000-0000"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        Date *
                      </label>
                      <input type="date" required className="form-input" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        Time *
                      </label>
                      <select required className="form-input">
                        <option value="">Select</option>
                        <option>11:00 AM</option>
                        <option>12:00 PM</option>
                        <option>1:00 PM</option>
                        <option>5:00 PM</option>
                        <option>6:00 PM</option>
                        <option>7:00 PM</option>
                        <option>8:00 PM</option>
                        <option>9:00 PM</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        Guests *
                      </label>
                      <select required className="form-input">
                        <option value="">Select</option>
                        <option>1 person</option>
                        <option>2 people</option>
                        <option>3 people</option>
                        <option>4 people</option>
                        <option>5 people</option>
                        <option>6 people</option>
                        <option>7+ people</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-2">
                      Special Requests
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Allergies, celebrations, seating preferences..."
                      className="form-input resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full gap-2">
                    <Send className="w-4 h-4" />
                    Request Reservation
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact details */}
            <div className="card p-6 sm:p-8">
              <h3 className="text-2xl font-bold font-serif text-stone-900 mb-6">
                Get in Touch
              </h3>
              <div className="space-y-5">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-brand-600" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-400 font-medium">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-stone-900 font-semibold hover:text-brand-600 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-stone-900 font-semibold">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="mt-8 pt-6 border-t border-stone-100">
                <p className="text-sm text-stone-400 font-medium mb-3">
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, label: "Instagram" },
                    { icon: Facebook, label: "Facebook" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href="#"
                      className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-brand-50 hover:text-brand-600 transition-all duration-300"
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="card p-6 sm:p-8">
              <h3 className="text-lg font-bold font-serif text-stone-900 mb-4">
                Opening Hours
              </h3>
              <div className="space-y-3">
                {[
                  { day: "Monday — Thursday", hours: "11:00 AM — 10:00 PM" },
                  { day: "Friday — Saturday", hours: "11:00 AM — 11:00 PM" },
                  { day: "Sunday", hours: "12:00 PM — 9:00 PM" },
                ].map((schedule) => (
                  <div
                    key={schedule.day}
                    className="flex items-center justify-between"
                  >
                    <span className="text-stone-600">{schedule.day}</span>
                    <span className="text-stone-900 font-semibold text-sm">
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}