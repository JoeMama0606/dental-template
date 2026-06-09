"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { business } from "@/data/business";

export default function Testimonials() {
  return (
    <section className="section-padding bg-blush-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold-600 font-body text-sm tracking-widest uppercase mb-2 block">
            {business.testimonialsLabel}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-charcoal-950 mb-4">
            {business.testimonialsTitle}
          </h2>
          <p className="text-charcoal-800 max-w-2xl mx-auto">
            {business.testimonialsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {business.testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-sm border border-cream-300 shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-gold-500 fill-gold-500"
                  />
                ))}
              </div>
              <Quote
                className="w-8 h-8 text-blush-400 mb-4"
                strokeWidth={1.5}
              />
              <p className="text-charcoal-800 leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cream-300 flex items-center justify-center font-display text-charcoal-950">
                  {t.author[0]}
                </div>
                <div>
                  <p className="font-display text-charcoal-950">{t.author}</p>
                  <p className="text-sm text-charcoal-800">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
