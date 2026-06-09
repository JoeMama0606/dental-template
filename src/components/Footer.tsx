import Link from "next/link";
import { Phone, MapPin, Clock, Mail, Instagram, Facebook } from "lucide-react";
import { business } from "@/data/business";

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="inline-block mb-6">
              <span className="font-display text-2xl text-white">
                {business.logoText[0]}{" "}
                <span className="text-gold-400">{business.logoText[1]}</span>
              </span>
            </Link>
            <p className="text-cream-300 text-sm leading-relaxed mb-6">
              {business.footerDescription}
            </p>
            <div className="flex gap-4">
              <a
                href={business.social.instagram}
                className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center hover:bg-gold-500 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={business.social.facebook}
                className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center hover:bg-gold-500 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6 text-gold-400">Explore</h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/book", label: "Book Consultation" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-300 hover:text-gold-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6 text-gold-400">
              Services
            </h4>
            <ul className="space-y-3 text-sm text-cream-300">
              {business.servicesList.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6 text-gold-400">Visit Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-gold-500 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-cream-200 text-sm">
                    {business.address.street}
                  </p>
                  <p className="text-cream-300 text-sm">
                    {business.address.city}, {business.address.state}{" "}
                    {business.address.zip}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  className="w-5 h-5 text-gold-500"
                  strokeWidth={1.5}
                />
                <a
                  href={`tel:${business.phone.raw}`}
                  className="text-cream-200 hover:text-gold-400 transition-colors text-sm"
                >
                  {business.phone.display}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  className="w-5 h-5 text-gold-500"
                  strokeWidth={1.5}
                />
                <a
                  href={`mailto:${business.email}`}
                  className="text-cream-200 hover:text-gold-400 transition-colors text-sm"
                >
                  {business.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="w-5 h-5 text-gold-500 mt-0.5"
                  strokeWidth={1.5}
                />
                <div className="text-sm text-cream-300">
                  <p>Mon–Fri: {business.hours.mondayToFriday}</p>
                  <p>Sat: {business.hours.saturday}</p>
                  <p>Sun: {business.hours.sunday}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white/5 rounded-sm border border-white/10">
              <p className="text-xs text-cream-300">
                <span className="text-gold-400 font-display">
                  {business.footerServiceAreaLabel}:
                </span>{" "}
                {business.footerServiceAreaText}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream-300 text-xs">
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-cream-300">
            <Link
              href="#"
              className="hover:text-gold-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="hover:text-gold-400 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
