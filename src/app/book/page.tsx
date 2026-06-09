import { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: `Book a Free Consultation | ${business.name} ${business.city} ${business.state}`,
  description: `Schedule your complimentary consultation at ${business.name} in ${business.city}, ${business.state}. Serving ${business.serviceArea[0]}, ${business.serviceArea[1]}, and ${business.serviceArea[4]}. No obligation, personalized skin analysis included.`,
};

export default function BookPage() {
  return (
    <div className="bg-cream-50 min-h-screen">
      <section className="relative bg-charcoal-950 text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display mb-6">
            {business.bookTitle[0]}
            <span className="text-gold-400">{business.bookTitle[1]}</span>
          </h1>
          <p className="text-lg text-cream-200 max-w-2xl mx-auto">
            {business.bookSubtitle}
          </p>
        </div>
      </section>

      <section className="section-padding max-w-3xl mx-auto">
        <div className="bg-white p-8 md:p-12 rounded-sm border border-cream-300 shadow-sm">
          <BookingForm />
        </div>
      </section>
    </div>
  );
}
