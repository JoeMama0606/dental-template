import { Metadata } from "next";
import Hero from "@/components/Hero";
import ServicesPreview from "@/components/ServicesPreview";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import LeadCapture from "@/components/LeadCapture";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: `${business.name} | Luxury Med Spa ${business.city} ${business.state} | Free Consultation`,
  description: `Top-rated med spa in ${business.city}, ${business.state} offering signature facials, chemical peels, laser treatments, body contouring & more. Serving ${business.serviceAreaPhrase}. Book your free consultation.`,
};

export default function Home() {
  return (
    <>
      <LocalBusinessSchema />
      <Hero />
      <ServicesPreview />
      <WhyChooseUs />
      <Testimonials />
      <LeadCapture />
    </>
  );
}
