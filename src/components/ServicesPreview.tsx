"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Sparkles,
  Diamond,
  Zap,
  PersonStanding,
  ArrowRight,
} from "lucide-react";
import { business } from "@/data/business";

const iconMap: Record<string, any> = {
  Sparkles,
  Diamond,
  Zap,
  PersonStanding,
};

export default function ServicesPreview() {
  return (
    <section className="section-padding bg-cream-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold-600 font-body text-sm tracking-widest uppercase mb-2 block">
            {business.servicesLabel}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-charcoal-950 mb-4">
            {business.servicesTitle}
          </h2>
          <p className="text-charcoal-800 max-w-2xl mx-auto">
            {business.servicesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {business.servicesPreview.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white p-8 rounded-sm border border-cream-300 hover:border-gold-400 transition-all duration-300 hover:shadow-lg"
              >
                <Icon
                  className="w-10 h-10 text-gold-500 mb-6"
                  strokeWidth={1.5}
                />
                <h3 className="font-display text-xl text-charcoal-950 mb-3">
                  {service.name}
                </h3>
                <p className="text-charcoal-800 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center text-sm font-body tracking-widest uppercase text-gold-600 hover:text-gold-700 transition-colors"
                >
                  {business.servicesCardCta}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link href="/services" className="btn-secondary">
            {business.servicesCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
