import { Metadata } from "next";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import LeadCapture from "@/components/LeadCapture";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: `Contact Us | ${business.name} ${business.city} ${business.state} | ${business.serviceArea[0]} Location`,
  description: `Contact ${business.name} in ${business.city}, ${business.state}. Visit us at ${business.address.street} or call ${business.phone.display}. Serving ${business.serviceAreaPhrase}.`,
};

export default function ContactPage() {
  return (
    <div className="bg-cream-50">
      <section className="relative bg-charcoal-950 text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display mb-6">
            {business.contactTitle[0]}
            <span className="text-gold-400">
              {business.contactTitle[1]}
            </span>
            {business.contactTitle[2]}
          </h1>
          <p className="text-lg text-cream-200 max-w-2xl mx-auto">
            {business.contactSubtitle}
          </p>
        </div>
      </section>

      <section className="section-padding max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-display text-charcoal-950 mb-8">
              {business.contactFormTitle}
            </h2>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin
                  className="w-6 h-6 text-gold-500 mt-1"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="font-display text-lg text-charcoal-950 mb-1">
                    Address
                  </h3>
                  <p className="text-charcoal-800">
                    {business.address.street}
                    <br />
                    {business.address.city}, {business.address.state}{" "}
                    {business.address.zip}
                  </p>
                  <p className="text-sm text-charcoal-800 mt-1">
                    Conveniently located in {business.serviceArea[0]}, serving{" "}
                    {business.serviceArea[4]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone
                  className="w-6 h-6 text-gold-500 mt-1"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="font-display text-lg text-charcoal-950 mb-1">
                    Phone
                  </h3>
                  <a
                    href={`tel:${business.phone.raw}`}
                    className="text-charcoal-800 hover:text-gold-600 transition-colors"
                  >
                    {business.phone.display}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail
                  className="w-6 h-6 text-gold-500 mt-1"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="font-display text-lg text-charcoal-950 mb-1">
                    Email
                  </h3>
                  <a
                    href={`mailto:${business.email}`}
                    className="text-charcoal-800 hover:text-gold-600 transition-colors"
                  >
                    {business.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock
                  className="w-6 h-6 text-gold-500 mt-1"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="font-display text-lg text-charcoal-950 mb-1">
                    Hours
                  </h3>
                  <ul className="text-charcoal-800 space-y-1">
                    <li>Monday – Friday: {business.hours.mondayToFriday}</li>
                    <li>Saturday: {business.hours.saturday}</li>
                    <li>Sunday: {business.hours.sunday}</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-blush-100 rounded-sm">
              <h3 className="font-display text-lg text-charcoal-950 mb-2">
                Service Area
              </h3>
              <p className="text-charcoal-800 text-sm">
                We proudly serve clients throughout{" "}
                {business.serviceArea.join(", ")}, {business.state}.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 md:p-10 rounded-sm border border-cream-300 shadow-sm">
            <h2 className="text-2xl font-display text-charcoal-950 mb-2">
              {business.contactFormTitle2}
            </h2>
            <p className="text-charcoal-800 mb-6 text-sm">
              {business.contactFormSubtitle}
            </p>
            <LeadCapture fullWidth />
          </div>
        </div>
      </section>
    </div>
  );
}
