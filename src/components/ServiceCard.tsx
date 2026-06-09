"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  index: number;
}

export default function ServiceCard({ icon: Icon, title, description, features, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-white p-8 rounded-sm border border-cream-300 hover:border-gold-400 transition-all duration-300 hover:shadow-lg group"
    >
      <div className="w-14 h-14 bg-cream-100 rounded-sm flex items-center justify-center mb-6 group-hover:bg-gold-500/10 transition-colors">
        <Icon className="w-7 h-7 text-gold-600" strokeWidth={1.5} />
      </div>
      
      <h3 className="font-display text-2xl text-charcoal-950 mb-4">{title}</h3>
      <p className="text-charcoal-800 leading-relaxed mb-6 text-sm">{description}</p>
      
      <ul className="space-y-2">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-charcoal-800">
            <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
