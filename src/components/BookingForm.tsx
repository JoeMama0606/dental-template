"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MessageSquare,
} from "lucide-react";
import { business } from "@/data/business";

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setSubmitted(true), 800);
  };

  if (submitted) {
    const thankYouMessage = business.bookingThankYouMessage
      .replace("{name}", formData.name)
      .replace("{service}", formData.service)
      .replace("{date}", formData.date)
      .replace("{time}", formData.time);

    const confirmationMessage = business.bookingConfirmationMessage.replace(
      "{phone}",
      formData.phone
    );

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-white" />
        </div>
        <h2 className="font-display text-3xl text-charcoal-950 mb-4">
          {business.bookingThankYouTitle}
        </h2>
        <p className="text-charcoal-800 max-w-md mx-auto mb-6">
          {thankYouMessage}
        </p>
        <p className="text-charcoal-800 text-sm">{confirmationMessage}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-5"
        >
          <h3 className="font-display text-xl text-charcoal-950 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-gold-500" />{" "}
            {business.bookingStep1Title}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
                {business.bookingLabels.name} *
              </label>
              <input
                required
                type="text"
                className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none"
                placeholder={business.bookingPlaceholders.name}
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
                {business.bookingLabels.phone} *
              </label>
              <input
                required
                type="tel"
                className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none"
                placeholder={business.bookingPlaceholders.phone}
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
              {business.bookingLabels.email} *
            </label>
            <input
              required
              type="email"
              className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none"
              placeholder={business.bookingPlaceholders.email}
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="btn-primary w-full"
          >
            {business.bookingStep1Button}
          </button>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-5"
        >
          <h3 className="font-display text-xl text-charcoal-950 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gold-500" />{" "}
            {business.bookingStep2Title}
          </h3>

          <div>
            <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
              {business.bookingLabels.service} *
            </label>
            <select
              required
              className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none"
              value={formData.service}
              onChange={(e) =>
                setFormData({ ...formData, service: e.target.value })
              }
            >
              <option value="">Choose a service...</option>
              {business.bookingServices.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
                {business.bookingLabels.date} *
              </label>
              <input
                required
                type="date"
                className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
                {business.bookingLabels.time} *
              </label>
              <select
                required
                className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
              >
                <option value="">Select time...</option>
                {business.timeSlots.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-body tracking-wider uppercase text-charcoal-800 mb-2">
              {business.bookingLabels.notes}
            </label>
            <textarea
              rows={3}
              className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm focus:border-gold-500 focus:outline-none resize-none"
              placeholder={business.bookingPlaceholders.notes}
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
            />
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="btn-secondary flex-1"
            >
              {business.bookingBackButton}
            </button>
            <button type="submit" className="btn-primary flex-1">
              {business.bookingSubmitButton}
            </button>
          </div>
        </motion.div>
      )}
    </form>
  );
}
