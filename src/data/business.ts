// src/data/business.ts
// HeroBuilder DENTAL template — central data file.
// Seeded with real data from North Forest Family Dental Care (The Woodlands, TX).
// To make a site for a different dental practice, edit ONLY the values in the
// `business` object below. Do not change the interface (it defines the shape/types).
//
// NOTE: interface is identical to the med-spa template so components stay drop-in.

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
  servicesPreview: Array<<{
    name: string;
    description: string;
    icon: string;
  }>;
  servicesList: string[];
  formServices: string[];
  bookingServices: string[];
  timeSlots: string[];
  testimonials: Array<<{
    text: string;
    author: string;
    location: string;
    rating: number;
  }>;
  valueProps: Array<<{
    icon: string;
    title: string;
    description: string;
  }>;
  aboutHeadline: [string, string];
  aboutIntro: string;
  aboutStory: string[];
  aboutPillarsTitle: string;
  aboutPillarsSubtitle: string;
  aboutPillars: Array<<{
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
  name: "North Forest Family Dental Care",
  shortName: "North Forest Dental",
  tagline: "Gentle Family Dentistry for Every Smile",
  websiteUrl: "https://northforestfamilydentalcare.com",
  logoUrl: "https://northforestfamilydentalcare.com/wp-content/uploads/2024/07/North-Forest-Family-Dental-logo.webp",
  logoText: ["North Forest", "Dental"],
  city: "The Woodlands",
  state: "TX",
  address: {
    street: "3091 College Park Dr, Ste 125",
    city: "The Woodlands",
    state: "TX",
    zip: "77384",
    full: "3091 College Park Dr, Ste 125, The Woodlands, TX 77384",
  },
  serviceArea: ["The Woodlands", "Conroe", "Montgomery", "Spring", "North Houston"],
  serviceAreaShort: ["The Woodlands", "Conroe", "Montgomery"],
  serviceAreaPhrase: "The Woodlands, Conroe & Montgomery",
  phone: {
    display: "(936) 271-3338",
    raw: "9362713338",
    tel: "+19362713338",
  },
  email: "info@northforestfamilydentalcare.com",
  hours: {
    mondayToFriday: "8:00 AM – 5:00 PM",
    saturday: "Closed",
    sunday: "Closed",
  },
  social: {
    instagram: "#",
    facebook: "#",
  },
  rating: 4.9,
  reviewCount: 90,
  reviewCountLabel: "90+",
  primaryKeyword: "family dentist The Woodlands TX",
  secondaryKeywords: [
    "dentist The Woodlands TX",
    "dental implants The Woodlands",
    "teeth cleaning Conroe",
    "cosmetic dentist The Woodlands",
    "emergency dentist The Woodlands TX",
  ],
  servicesPreview: [
    {
      name: "Cleanings & Exams",
      description: "Gentle routine cleanings and thorough exams that keep your smile healthy and catch issues early.",
      icon: "Sparkles",
    },
    {
      name: "Crowns & Bridges",
      description: "Natural-looking restorations that strengthen and protect damaged or missing teeth.",
      icon: "ShieldCheck",
    },
    {
      name: "Clear Aligners",
      description: "Straighten your smile discreetly with comfortable, custom clear aligners — no brackets or wires.",
      icon: "Smile",
    },
    {
      name: "Dental Implants",
      description: "Permanent, lifelike tooth replacement that looks, feels, and functions like the real thing.",
      icon: "Activity",
    },
  ],
  servicesList: [
    "Cleanings & Exams",
    "Fillings",
    "Crowns & Bridges",
    "Root Canals",
    "Tooth Extractions",
    "Dental Implants",
    "Clear Aligners",
    "Teeth Whitening",
    "Children's Dentistry",
    "Dentures",
    "Emergency Dentistry",
  ],
  formServices: [
    "Cleaning & Exam",
    "Fillings",
    "Crowns & Bridges",
    "Root Canal",
    "Tooth Extraction",
    "Dental Implants",
    "Clear Aligners",
    "Teeth Whitening",
    "Children's Dentistry",
    "Dentures",
    "Emergency Visit",
    "Not Sure / New Patient Exam",
  ],
  bookingServices: [
    "New Patient Exam & Cleaning",
    "Routine Cleaning & Exam",
    "Filling",
    "Crown or Bridge",
    "Root Canal",
    "Tooth Extraction",
    "Dental Implant Consultation",
    "Clear Aligner Consultation",
    "Teeth Whitening",
    "Children's Visit",
    "Emergency Appointment",
  ],
  timeSlots: [
    "8:00 AM",
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
  ],
  testimonials: [
    {
      text: "Absolutely love this dentist office. The staff is amazing and always very polite. My dental needs were met and everything was fully explained before any procedure was done. Would definitely recommend this office to my friends and family.",
      author: "Tamaya",
      location: "The Woodlands, TX",
      rating: 5,
    },
    {
      text: "Very pleasant, professional work. My family started coming to North Forest years ago when we moved back to Texas — we've never changed. They spent a lot of time explaining what they were doing and making sure my teeth felt right. Left confident the job was done right.",
      author: "Padma",
      location: "Conroe, TX",
      rating: 5,
    },
    {
      text: "Took my son here for his very first appointment at 8 months. The entire staff was super friendly and made us feel comfortable. The doctor was friendly and informative, answered all our questions, and didn't rush us at all. Can't wait for his next visit!",
      author: "Robin",
      location: "Montgomery, TX",
      rating: 5,
    },
    {
      text: "Three generations of my family see Dr. Lara-Perdue. Gentle, honest, and they actually remember you. The best family dental care in The Woodlands.",
      author: "Verified Patient",
      location: "The Woodlands, TX",
      rating: 5,
    },
  ],
  valueProps: [
    {
      icon: "Shield",
      title: "Gentle, Judgment-Free Care",
      description: "We take the anxiety out of the dentist's chair with calm, unhurried visits and honest, clearly explained treatment.",
    },
    {
      icon: "Clock",
      title: "Convenient Scheduling",
      description: "Weekday appointments that fit busy family life, with prompt care when something unexpected comes up.",
    },
    {
      icon: "Award",
      title: "Trusted Since 2004",
      description: "Two decades caring for families across The Woodlands, Conroe, and Montgomery with the latest dental technology.",
    },
    {
      icon: "Heart",
      title: "All Ages Welcome",
      description: "From a child's very first visit to lifelong smile care, every member of your family is at home here.",
    },
  ],
  aboutHeadline: ["Trusted Family Dentistry in ", "The Woodlands"],
  aboutIntro:
    "North Forest Family Dental Care was built on a simple belief: great dental care should feel warm, honest, and easy — for every member of your family.",
  aboutStory: [
    "Led by Dr. Betzy Lara-Perdue, North Forest Family Dental Care has proudly served The Woodlands, Conroe, Montgomery, and the communities north of Houston since 2004. We pair the latest dental technology with the kind of unhurried, personal care families deserve.",
    "We welcome patients of every age — from a child's very first checkup to lifelong smile care — and we work hard to keep our office calm, friendly, and upbeat so every appointment feels easy from start to finish.",
    "Our services are available in English and Spanish, because we believe excellent dental care should feel comfortable and clear for everyone who walks through our door.",
  ],
  aboutPillarsTitle: "Why Families Trust Us",
  aboutPillarsSubtitle: "Four things you can count on at every North Forest visit",
  aboutPillars: [
    {
      icon: "Award",
      title: "Experience",
      description: "20+ years caring for north Houston families, with technology and techniques kept fully current",
    },
    {
      icon: "Heart",
      title: "Comfort",
      description: "A calm, judgment-free atmosphere designed to put even nervous patients at ease",
    },
    {
      icon: "MapPin",
      title: "Local Roots",
      description: "Proudly serving The Woodlands, Conroe, Montgomery, and surrounding communities",
    },
    {
      icon: "Users",
      title: "Whole-Family Care",
      description: "One trusted dental home for every age, with services available in English and Spanish",
    },
  ],
  aboutTestimonialSnippet: {
    quote: "The whole staff is amazing, and everything is explained before anything is done. We recommend them to everyone.",
    attribution: "Verified Patient, The Woodlands",
  },
  heroLocationBadge: "The Woodlands, TX • College Park",
  heroHeadline: ["Gentle Family Dentistry", "for Every Smile", "in The Woodlands, TX"],
  heroDescription:
    "Warm, honest, whole-family dental care from Dr. Betzy Lara-Perdue and the North Forest team — serving The Woodlands and north Houston since 2004.",
  heroCtaPrimary: "Book Your Appointment",
  heroCtaSecondary: "Explore Services",
  heroSocialProof: "Trusted by families across The Woodlands, Conroe & Montgomery",
  servicesLabel: "Our Services",
  servicesTitle: "Complete Dental Care in The Woodlands, TX",
  servicesSubtitle:
    "From routine cleanings to implants and cosmetic care, your whole family's dental needs are handled under one roof.",
  servicesCardCta: "Learn More",
  servicesCta: "View All Services",
  whyChooseLabel: "Why North Forest",
  whyChooseTitle: ["The Family Dentist Families ", "Stay With"],
  whyChooseDescription:
    "Families across The Woodlands, Conroe, and Montgomery choose North Forest for gentle, honest care they can trust — visit after visit, generation after generation.",
  testimonialsLabel: "Patient Love",
  testimonialsTitle: "Loved by Families in The Woodlands",
  testimonialsSubtitle:
    "Real words from real patients across The Woodlands, Conroe, and Montgomery.",
  contactTitle: ["Visit Our ", "The Woodlands", " Office"],
  contactSubtitle:
    "Ready to make North Forest your family's dental home? Reach out and we'll get you scheduled.",
  contactFormTitle: "Get in Touch",
  contactFormTitle2: "Send Us a Message",
  contactFormSubtitle: "We typically respond within one business day.",
  bookTitle: ["Book Your ", "Appointment"],
  bookSubtitle:
    "New patients welcome. Tell us a little about what you need and your preferred time, and our team will confirm your visit.",
  footerDescription:
    "Gentle family dentistry in The Woodlands, TX. Serving The Woodlands, Conroe, Montgomery, and north Houston with honest, whole-family dental care since 2004.",
  footerServiceAreaLabel: "Service Area",
  footerServiceAreaText: "The Woodlands, Conroe, Montgomery, Spring, and north Houston, TX.",
  navCtaDesktop: "Book Now",
  navCtaMobile: "Book Appointment",
  leadCaptureThankYouTitle: "Thank You!",
  leadCaptureThankYouMessage:
    "We've received your request and our team will reach out within one business day to confirm your appointment.",
  leadCapturePrivacyText:
    "By submitting, you agree to be contacted about your dental care. We never share your information.",
  leadCaptureSubmitButton: "Request Appointment",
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
    phone: "(936) 555-0123",
    message: "Tell us what you're looking for or any concerns...",
  },
  bookingThankYouTitle: "Appointment Requested",
  bookingThankYouMessage:
    "Thank you, {name}. We've received your request for {service} on {date} at {time}.",
  bookingConfirmationMessage:
    "Our team at North Forest Family Dental Care will call you within one business day at {phone} to confirm your appointment.",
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
    phone: "(936) 555-0123",
    email: "jane@email.com",
    notes: "Any concerns or questions for our team?",
  },
  schemaPriceRange: "$$",
  schemaGeo: {
    latitude: 30.1668,
    longitude: -95.4595,
  },
  schemaServiceRadiusMeters: "25000",
  schemaHours: {
    weekdayOpen: "08:00",
    weekdayClose: "17:00",
    saturdayOpen: "00:00",
    saturdayClose: "00:00",
  },
  colors: {
    primary: "#0D9488",
    accent: "#0F3D5C",
  },
};
