"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, MapPin, ArrowRight } from "lucide-react";
import { business } from "@/data/business";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-charcoal-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gold-600/10 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream-50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <MapPin className="w-4 h-4 text-gold-400" />
              <span className="text-gold-400 font-body text-sm tracking-widest uppercase">
                {business.heroLocationBadge}
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-white leading-[1.1] mb-8 text-balance">
              {business.heroHeadline[0]}
              <br />
              <span className="text-gold-400">{business.heroHeadline[1]}</span>
              <br />
              {business.heroHeadline[2]}
            </h1>

            <p className="text-lg md:text-xl text-cream-200 max-w-2xl mb-10 leading-relaxed font-body">
              {business.heroDescription}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/book" className="btn-primary group">
                {business.heroCtaPrimary}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="btn-secondary border-white text-white hover:bg-white hover:text-charcoal-950"
              >
                {business.heroCtaSecondary}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i === 5 ? "text-gold-400 fill-gold-400/50" : "text-gold-400 fill-gold-400"}`}
                    />
                  ))}
                </div>
                <span className="text-white font-display text-lg">
                  {business.rating}
                </span>
              </div>
              <div className="h-6 w-px bg-cream-300/30" />
              <p className="text-cream-300 text-sm">
                {business.heroSocialProof}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-2/5 h-4/5 rounded-l-sm overflow-hidden bg-blush-200/20">
        <div className="absolute inset-0 flex items-center justify-center text-blush-400/50 font-display text-2xl">
          Hero Image
        </div>
      </div>
    </section>
  );
}
