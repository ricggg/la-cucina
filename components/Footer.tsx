import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-2xl font-bold font-serif">La Cucina</h3>
            <p className="text-xs uppercase tracking-[0.3em] text-brand-400 mt-1">
              Ristorante Italiano
            </p>
            <p className="mt-4 text-stone-400 text-sm leading-relaxed">
              Authentic Italian cuisine crafted with love since 1999. Every dish
              tells a story of tradition and passion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {["Home", "About", "Menu", "Reviews", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4">Hours</h4>
            <div className="space-y-2.5 text-sm text-stone-400">
              <p>Mon — Thu: 11 AM — 10 PM</p>
              <p>Fri — Sat: 11 AM — 11 PM</p>
              <p>Sunday: 12 PM — 9 PM</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <a
                href="tel:+15551234567"
                className="flex items-center gap-3 text-sm text-stone-400 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-400" />
                (555) 123-4567
              </a>
              <a
                href="mailto:hello@lacucina.com"
                className="flex items-center gap-3 text-sm text-stone-400 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-brand-400" />
                hello@lacucina.com
              </a>
              <div className="flex items-start gap-3 text-sm text-stone-400">
                <MapPin className="w-4 h-4 text-brand-400 mt-0.5" />
                123 Main Street
                <br />
                Downtown, NY 10001
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-stone-500">
            &copy; {new Date().getFullYear()} La Cucina. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-stone-500 hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}