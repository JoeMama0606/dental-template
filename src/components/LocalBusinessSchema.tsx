import { business } from "@/data/business";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: business.name,
    image: business.logoUrl,
    "@id": business.websiteUrl,
    url: business.websiteUrl,
    telephone: business.phone.tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.schemaGeo.latitude,
      longitude: business.schemaGeo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: business.schemaHours.weekdayOpen,
        closes: business.schemaHours.weekdayClose,
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: business.schemaHours.saturdayOpen,
        closes: business.schemaHours.saturdayClose,
      },
    ],
    priceRange: business.schemaPriceRange,
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: business.schemaGeo.latitude,
        longitude: business.schemaGeo.longitude,
      },
      geoRadius: business.schemaServiceRadiusMeters,
    },
    serviceType: business.servicesList,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
