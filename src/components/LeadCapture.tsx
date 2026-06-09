"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Send } from "lucide-react";
import { business } from "@/data/business";

export default function LeadCapture({
  fullWidth = false,
}: {
  fullWidth?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setSubmitted(true), 600);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-cream-100 p-8 rounded-sm border border-gold-400 text-center"
      >
        <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-white" />
        </div>
        <h3 className="font-display text-2xl text-charcoal-950 mb-2">
          {business.leadCaptureThankYouTitle}
        </h3>
        <p className="text-charcoal-800">
          {business.leadCaptureThankYouMessage}
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div
        className={`grid grid-cols-1 ${
          fullWidth ? "" : "md:grid-cols-2"
        } gap-5`}
      >
        <div>
          <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
            {business.leadCaptureLabels.name}
          </label>
          <input
            required
            type="text"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none transition-colors font-body"
            placeholder={business.leadCapturePlaceholders.name}
          />
        </div>
        <div>
          <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
            {business.leadCaptureLabels.email}
          </label>
          <input
            required
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none transition-colors font-body"
            placeholder={business.leadCapturePlaceholders.email}
          />
        </div>
      </div>

      <div
        className={`grid grid-cols-1 ${
          fullWidth ? "" : "md:grid-cols-2"
        } gap-5`}
      >
        <div>
          <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
            {business.leadCaptureLabels.phone}
          </label>
          <input
            required
            type="tel"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none transition-colors font-body"
            placeholder={business.leadCapturePlaceholders.phone}
          />
        </div>
        <div>
          <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
            {business.leadCaptureLabels.service}
          </label>
          <select
            required
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
            className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none transition-colors font-body"
          >
            <option value="">Select a service...</option>
            {business.formServices.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
          {business.leadCaptureLabels.message}{" "}
          <span className="text-charcoal-800/50">(Optional)</span>
        </label>
        <textarea
          rows={4}
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none transition-colors font-body resize-none"
          placeholder={business.leadCapturePlaceholders.message}
        />
      </div>

      <button type="submit" className="btn-primary w-full group">
        <Send className="w-4 h-4 mr-2" />
        {business.leadCaptureSubmitButton}
      </button>

      <p className="text-xs text-charcoal-800 text-center">
        {business.leadCapturePrivacyText}
      </p>
    </form>
  );
}
