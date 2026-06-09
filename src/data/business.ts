// src/data/business.ts
// HeroBuilder med spa template — central data file.
// To make a site for a different med spa, edit ONLY the values in the `business`
// object below. Do not change the interface (it defines the shape/types).

export interface Business {
  name: string;
  shortName: string;
  tagline: string;
  websiteUrl: string;
  logoUrl: string;
  logoText: [string, string];
  city: string;
  state: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    full: string;
  };
  serviceArea: string[];
  serviceAreaShort: string[];
  serviceAreaPhrase: string;
  phone: {
    display: string;
    raw: string;
    tel: string;
  };
  email: string;
  hours: {
    mondayToFriday: string;
    saturday: string;
    sunday: string;
  };
  social: {
    instagram: string;
    facebook: string;
  };
  rating: number;
  reviewCount: number;
  reviewCountLabel: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  servicesPreview: Array<{
    name: string;
    description: string;
    icon: string;
  }>;
  servicesList: string[];
  formServices: string[];
  bookingServices: string[];
  timeSlots: string[];
  testimonials: Array<{
    text: string;
    author: string;
    location: string;
    rating: number;
  }>;
  valueProps: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  aboutHeadline: [string, string];
  aboutIntro: string;
  aboutStory: string[];
  aboutPillarsTitle: string;
  aboutPillarsSubtitle: string;
  aboutPillars: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  aboutTestimonialSnippet: {
    quote: string;
    attribution: string;
  };
  heroLocationBadge: string;
  heroHeadline: [string, string, string];
  heroDescription: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroSocialProof: string;
  servicesLabel: string;
  servicesTitle: string;
  servicesSubtitle: string;
  servicesCardCta: string;
  servicesCta: string;
  whyChooseLabel: string;
  whyChooseTitle: [string, string];
  whyChooseDescription: string;
  testimonialsLabel: string;
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  contactTitle: [string, string, string];
  contactSubtitle: string;
  contactFormTitle: string;
  contactFormTitle2: string;
  contactFormSubtitle: string;
  bookTitle: [string, string];
  bookSubtitle: string;
  footerDescription: string;
  footerServiceAreaLabel: string;
  footerServiceAreaText: string;
  navCtaDesktop: string;
  navCtaMobile: string;
  leadCaptureThankYouTitle: string;
  leadCaptureThankYouMessage: string;
  leadCapturePrivacyText: string;
  leadCaptureSubmitButton: string;
  leadCaptureLabels: {
    name: string;
    email: string;
    phone: string;
    service: string;
    message: string;
  };
  leadCapturePlaceholders: {
    name: string;
    email: string;
    phone: string;
    message: string;
  };
  bookingThankYouTitle: string;
  bookingThankYouMessage: string;
  bookingConfirmationMessage: string;
  bookingStep1Title: string;
  bookingStep1Button: string;
  bookingStep2Title: string;
  bookingBackButton: string;
  bookingSubmitButton: string;
  bookingLabels: {
    name: string;
    phone: string;
    email: string;
    service: string;
    date: string;
    time: string;
    notes: string;
  };
  bookingPlaceholders: {
    name: string;
    phone: string;
    email: string;
    notes: string;
  };
  schemaPriceRange: string;
  schemaGeo: {
    latitude: number;
    longitude: number;
  };
  schemaServiceRadiusMeters: string;
  schemaHours: {
    weekdayOpen: string;
    weekdayClose: string;
    saturdayOpen: string;
    saturdayClose: string;
  };
  colors: {
    primary: string;
    accent: string;
  };
}

export const business: Business = {
  name: "LIV Med Spa & Facials",
  shortName: "LIV Med Spa",
  tagline: "Luxury Facials & Aesthetic Excellence",
  websiteUrl: "https://livmedspa.com",
  logoUrl: "https://livmedspa.com/logo.jpg",
  logoText: ["LIV", "Med Spa"],
  city: "Spring",
  state: "TX",
  address: {
    street: "16741 Champion Forest Dr",
    city: "Spring",
    state: "TX",
    zip: "77379",
    full: "16741 Champion Forest Dr, Spring, TX 77379",
  },
  serviceArea: ["Champion Forest", "Klein", "Champions", "The Woodlands", "North Houston"],
  serviceAreaShort: ["Champion Forest", "Klein", "North Houston"],
  serviceAreaPhrase: "Champion Forest, Klein & north Houston",
  phone: {
    display: "(346) 395-8095",
    raw: "3463958095",
    tel: "+13463958095",
  },
  email: "hello@livmedspa.com",
  hours: {
    mondayToFriday: "9:00 AM – 7:00 PM",
    saturday: "9:00 AM – 5:00 PM",
    sunday: "Closed",
  },
  social: {
    instagram: "#",
    facebook: "#",
  },
  rating: 4.9,
  reviewCount: 19,
  reviewCountLabel: "19+",
  primaryKeyword: "med spa Spring TX",
  secondaryKeywords: [
    "facials Spring TX",
    "microdermabrasion Spring",
    "chemical peels Houston",
    "laser facials Spring",
    "body contouring Spring TX",
  ],
  servicesPreview: [
    {
      name: "Signature Facials",
      description: "Customized luxury facials with medical-grade products for radiant, rejuvenated skin.",
      icon: "Sparkles",
    },
    {
      name: "Microdermabrasion",
      description: "Advanced exfoliation revealing smoother, brighter skin with zero downtime.",
      icon: "Diamond",
    },
    {
      name: "Chemical Peels",
      description: "Professional-grade peels targeting acne, pigmentation, and aging concerns.",
      icon: "Zap",
    },
    {
      name: "Body Contouring",
      description: "Non-invasive sculpting and skin tightening for your ideal silhouette.",
      icon: "PersonStanding",
    },
  ],
  servicesList: [
    "Signature Facials",
    "Microdermabrasion",
    "Chemical Peels",
    "Laser Facials",
    "Body Contouring",
    "Skin Tightening",
    "LED Light Therapy",
    "Laser Lipo",
    "Wood Therapy",
  ],
  formServices: [
    "Signature Facial",
    "Microdermabrasion",
    "Chemical Peel",
    "Laser Facial",
    "Body Contouring",
    "Skin Tightening",
    "LED Light Therapy",
    "Laser Lipo",
    "Wood Therapy",
    "Not Sure / Consultation",
  ],
  bookingServices: [
    "Signature Facial",
    "Microdermabrasion",
    "Chemical Peel",
    "Laser Facial",
    "Body Contouring",
    "Skin Tightening",
    "LED Light Therapy",
    "Laser Lipo / Fat Transfer",
    "Wood Therapy",
    "Comprehensive Consultation",
  ],
  timeSlots: [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
  ],
  testimonials: [
    {
      text: "I have been to several med spas in Houston and LIV is by far the most luxurious. My signature facial left my skin glowing for weeks. The Champion Forest location is so convenient.",
      author: "Sarah M.",
      location: "Spring, TX",
      rating: 5,
    },
    {
      text: "The microdermabrasion and chemical peel combo completely transformed my acne scars. The staff is incredibly knowledgeable and the space feels like a true retreat.",
      author: "Jennifer K.",
      location: "Klein, TX",
      rating: 5,
    },
    {
      text: "Finally a med spa in north Houston that understands luxury. The body contouring results exceeded my expectations. Worth every penny.",
      author: "Michelle R.",
      location: "Champions, TX",
      rating: 5,
    },
    {
      text: "I booked the laser facial package and saw visible results after my first session. The consultation was thorough and there was zero pressure. Highly recommend for anyone in Spring.",
      author: "Amanda T.",
      location: "The Woodlands, TX",
      rating: 5,
    },
  ],
  valueProps: [
    {
      icon: "Shield",
      title: "Medical-Grade Safety",
      description: "All treatments use FDA-cleared devices and clinically proven protocols in a sterile, comfortable environment.",
    },
    {
      icon: "Clock",
      title: "Minimal Downtime",
      description: "Advanced techniques mean you can return to your routine immediately — perfect for busy Spring professionals.",
    },
    {
      icon: "Award",
      title: "Expert Practitioners",
      description: "Licensed aestheticians with specialized training in advanced facial and body contouring technologies.",
    },
    {
      icon: "Heart",
      title: "Personalized Care",
      description: "No two skins are alike. Every treatment plan is uniquely crafted for your goals and skin type.",
    },
  ],
  aboutHeadline: ["Where Luxury Meets ", "Results"],
  aboutIntro:
    "LIV Med Spa & Facials was founded with a singular vision: to bring world-class aesthetic treatments to Spring, TX in an environment of uncompromising luxury.",
  aboutStory: [
    "Located in the heart of Champion Forest, LIV Med Spa has become the destination of choice for discerning clients across Spring, Klein, Champions, and north Houston who refuse to compromise on quality.",
    "We believe that effective skincare is both an art and a science. Every treatment begins with a comprehensive skin analysis and consultation, ensuring that your experience is as unique as your skin.",
    "Our state-of-the-art facility combines medical-grade technology with the serene ambiance of a luxury day spa, creating an environment where you can truly relax while achieving transformative results.",
  ],
  aboutPillarsTitle: "Why Clients Trust Us",
  aboutPillarsSubtitle: "Four pillars that define every experience at LIV Med Spa",
  aboutPillars: [
    {
      icon: "Award",
      title: "Expertise",
      description: "Licensed aestheticians with advanced certifications in medical-grade treatments",
    },
    {
      icon: "Heart",
      title: "Personalization",
      description: "No cookie-cutter facials. Every treatment is tailored to your skin's unique needs",
    },
    {
      icon: "MapPin",
      title: "Local Focus",
      description: "Proudly serving Spring, Klein, Champions, and north Houston communities",
    },
    {
      icon: "Users",
      title: "Results",
      description: "Visible improvements from the first session, with progressive long-term benefits",
    },
  ],
  aboutTestimonialSnippet: {
    quote: "The best med spa experience in Spring. My skin has never looked better.",
    attribution: "Verified Client, Champions Area",
  },
  heroLocationBadge: "Spring, TX • Champion Forest",
  heroHeadline: ["Luxury Facials &", "Aesthetic Excellence", "in Spring, TX"],
  heroDescription:
    "Experience transformative skincare at LIV Med Spa. Medical-grade treatments, personalized care, and visible results in the heart of Champion Forest.",
  heroCtaPrimary: "Book Your Free Consultation",
  heroCtaSecondary: "Explore Services",
  heroSocialProof: "Loved by clients in Champion Forest, Klein & north Houston",
  servicesLabel: "Our Treatments",
  servicesTitle: "Premium Services in Spring, TX",
  servicesSubtitle:
    "From rejuvenating facials to advanced body treatments, every service is delivered with precision and care.",
  servicesCardCta: "Learn More",
  servicesCta: "View All Services",
  whyChooseLabel: "Why LIV Med Spa",
  whyChooseTitle: ["The Preferred Med Spa in ", "Spring, TX"],
  whyChooseDescription:
    "Clients from Champion Forest, Klein, and north Houston choose LIV for our unwavering commitment to safety, results, and luxury. We combine clinical expertise with a serene spa experience.",
  testimonialsLabel: "Client Love",
  testimonialsTitle: "Trusted in Spring & North Houston",
  testimonialsSubtitle:
    "Real results from real clients across Champion Forest, Klein, and The Woodlands.",
  contactTitle: ["Visit Our ", "Spring, TX", " Location"],
  contactSubtitle:
    "Ready to begin your transformation? Reach out to schedule your complimentary consultation.",
  contactFormTitle: "Get in Touch",
  contactFormTitle2: "Send a Message",
  contactFormSubtitle: "We typically respond within 2 business hours.",
  bookTitle: ["Book Your ", "Free Consultation"],
  bookSubtitle:
    "Begin your journey to radiant skin. Our complimentary consultations include a comprehensive skin analysis and personalized treatment plan.",
  footerDescription:
    "Luxury med spa and facial treatments in Spring, TX. Serving Champion Forest, Klein, Champions, and north Houston with medical-grade aesthetic care.",
  footerServiceAreaLabel: "Service Area",
  footerServiceAreaText: "Spring, Klein, Champions, The Woodlands, and north Houston, TX.",
  navCtaDesktop: "Book Now",
  navCtaMobile: "Book Free Consultation",
  leadCaptureThankYouTitle: "Thank You!",
  leadCaptureThankYouMessage:
    "We have received your inquiry and will contact you within 2 business hours to confirm your consultation.",
  leadCapturePrivacyText:
    "By submitting, you agree to be contacted about our services. We never share your information.",
  leadCaptureSubmitButton: "Request Consultation",
  leadCaptureLabels: {
    name: "Full Name",
    email: "Email",
    phone: "Phone",
    service: "Service Interest",
    message: "Message",
  },
  leadCapturePlaceholders: {
    name: "Jane Doe",
    email: "jane@email.com",
    phone: "(346) 555-0123",
    message: "Tell us about your skin goals or concerns...",
  },
  bookingThankYouTitle: "Consultation Requested",
  bookingThankYouMessage:
    "Thank you, {name}. We have received your request for {service} on {date} at {time}.",
  bookingConfirmationMessage:
    "Our team at LIV Med Spa will call you within 24 hours at {phone} to confirm your appointment.",
  bookingStep1Title: "Your Information",
  bookingStep1Button: "Continue to Scheduling",
  bookingStep2Title: "Select Service & Time",
  bookingBackButton: "Back",
  bookingSubmitButton: "Confirm Booking",
  bookingLabels: {
    name: "Full Name",
    phone: "Phone",
    email: "Email",
    service: "Service",
    date: "Preferred Date",
    time: "Preferred Time",
    notes: "Notes",
  },
  bookingPlaceholders: {
    name: "Jane Doe",
    phone: "(346) 555-0123",
    email: "jane@email.com",
    notes: "Any skin concerns or questions?",
  },
  schemaPriceRange: "$$",
  schemaGeo: {
    latitude: 30.0794,
    longitude: -95.4173,
  },
  schemaServiceRadiusMeters: "25000",
  schemaHours: {
    weekdayOpen: "09:00",
    weekdayClose: "19:00",
    saturdayOpen: "09:00",
    saturdayClose: "17:00",
  },
  colors: {
    primary: "#C9A96E",
    accent: "#D4A89A",
  },
};
