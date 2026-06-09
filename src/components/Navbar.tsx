"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { business } from "@/data/business";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream-50/95 backdrop-blur-md border-b border-cream-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display text-2xl md:text-3xl text-charcoal-950 tracking-tight">
              {business.logoText[0]}{" "}
              <span className="text-gold-500">{business.logoText[1]}</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-body text-sm tracking-widest uppercase transition-colors ${
                  pathname === link.href
                    ? "text-gold-600"
                    : "text-charcoal-800 hover:text-gold-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${business.phone.raw}`}
              className="flex items-center gap-2 text-sm text-charcoal-800 hover:text-gold-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              {business.phone.display}
            </a>
            <Link href="/book" className="btn-primary text-xs py-3 px-6">
              {business.navCtaDesktop}
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-charcoal-950"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream-50 border-b border-cream-300 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block font-body text-sm tracking-widest uppercase ${
                    pathname === link.href
                      ? "text-gold-600"
                      : "text-charcoal-800"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-cream-300">
                <a
                  href={`tel:${business.phone.raw}`}
                  className="flex items-center gap-2 text-sm text-charcoal-800 mb-4"
                >
                  <Phone className="w-4 h-4" />
                  {business.phone.display}
                </a>
                <Link
                  href="/book"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary w-full text-center"
                >
                  {business.navCtaMobile}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
