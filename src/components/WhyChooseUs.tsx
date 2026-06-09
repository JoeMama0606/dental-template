"use client";

import { motion } from "framer-motion";
import { Shield, Clock, Award, Heart } from "lucide-react";
import { business } from "@/data/business";

const iconMap: Record<string, any> = {
  Shield,
  Clock,
  Award,
  Heart,
};

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-charcoal-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-gold-600/10 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-gold-400 font-body text-sm tracking-widest uppercase mb-4 block">
              {business.whyChooseLabel}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display mb-6 text-balance">
              {business.whyChooseTitle[0]}
              <span className="text-gold-400">
                {business.whyChooseTitle[1]}
              </span>
            </h2>
            <p className="text-cream-200 text-lg leading-relaxed mb-8">
              {business.whyChooseDescription}
            </p>
            <div className="flex items-center gap-4 p-6 bg-white/5 rounded-sm border border-white/10">
              <div className="text-center">
                <span className="block text-3xl font-display text-gold-400">
                  {business.rating}
                </span>
                <span className="text-xs text-cream-300 uppercase tracking-wider">
                  Stars
                </span>
              </div>
              <div className="h-12 w-px bg-white/20" />
              <div>
                <p className="text-cream-200 text-sm">
                  &ldquo;{business.aboutTestimonialSnippet.quote}&rdquo;
                </p>
                <p className="text-gold-400 text-xs mt-1">
                  — {business.aboutTestimonialSnippet.attribution}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {business.valueProps.map((reason, index) => {
              const Icon = iconMap[reason.icon];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="bg-white/5 p-6 rounded-sm border border-white/10 hover:border-gold-400/50 transition-colors"
                >
                  <Icon
                    className="w-8 h-8 text-gold-400 mb-4"
                    strokeWidth={1.5}
                  />
                  <h3 className="font-display text-lg mb-2">{reason.title}</h3>
                  <p className="text-cream-300 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
