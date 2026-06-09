import { Metadata } from "next";
import { Award, MapPin, Heart, Users } from "lucide-react";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: `About Us | ${business.name} ${business.city} ${business.state} | ${business.serviceArea[0]} Med Spa`,
  description: `Meet the team behind ${business.name} in ${business.city}, ${business.state}. Learn about our philosophy, expertise, and commitment to luxury aesthetic care in ${business.serviceArea[0]} and ${business.serviceArea[4]}.`,
};

const pillarIconMap: Record<string, any> = {
  Award,
  Heart,
  MapPin,
  Users,
};

export default function AboutPage() {
  return (
    <div className="bg-cream-50">
      <section className="relative bg-charcoal-950 text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display mb-6">
              {business.aboutHeadline[0]}
              <span className="text-gold-400">{business.aboutHeadline[1]}</span>
            </h1>
            <p className="text-lg md:text-xl text-cream-200 leading-relaxed">
              {business.aboutIntro}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/5] rounded-sm overflow-hidden bg-blush-200">
            <div className="absolute inset-0 flex items-center justify-center text-blush-400">
              <span className="font-display text-2xl">Spa Interior</span>
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-display text-charcoal-950 mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-charcoal-800 leading-relaxed">
              {business.aboutStory.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display text-charcoal-950 mb-4">
              {business.aboutPillarsTitle}
            </h2>
            <p className="text-charcoal-800 max-w-2xl mx-auto">
              {business.aboutPillarsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {business.aboutPillars.map((item, i) => {
              const Icon = pillarIconMap[item.icon];
              return (
                <div
                  key={i}
                  className="bg-white p-8 rounded-sm border border-cream-300 text-center"
                >
                  <Icon
                    className="w-10 h-10 text-gold-500 mx-auto mb-4"
                    strokeWidth={1.5}
                  />
                  <h3 className="font-display text-xl text-charcoal-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-charcoal-800 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
