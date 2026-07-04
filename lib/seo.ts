import type { BusinessConfig, Locale } from "@/lib/types/business";

export function buildJsonLd(business: BusinessConfig, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "GroceryStore"],
    name: business.brand.name[locale],
    description: business.brand.shortDescription[locale],
    telephone: business.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.street,
      addressLocality: business.city,
      addressCountry: business.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.coordinates.lat,
      longitude: business.coordinates.lng,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating,
      reviewCount: business.reviewCount,
    },
    url: business.mapUrl,
  };
}

export function getSiteRoutes() {
  return ["", "/products", "/about", "/contact"] as const;
}
