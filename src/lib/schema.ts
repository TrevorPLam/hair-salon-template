import type { SalonInfo, Service, TeamMember, FAQItem } from "./content-model";

/**
 * JSON-LD schema for LocalBusiness / BeautySalon.
 * Use on homepage or contact page.
 */
export function localBusinessSchema(salon: SalonInfo, baseUrl: string = "") {
  const address = {
    "@type": "PostalAddress",
    streetAddress: salon.address.street,
    addressLocality: salon.address.city,
    addressRegion: salon.address.state,
    postalCode: salon.address.zip,
  };

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: salon.name,
    description: salon.description,
    url: baseUrl,
    telephone: salon.phone,
    email: salon.email,
    address,
    priceRange: salon.priceRange ?? "$$",
    openingHoursSpecification: salon.openingHours.map((line) => {
      const [day, hours] = line.split(" ");
      const dayMap: Record<string, string> = {
        Mo: "Monday",
        Tu: "Tuesday",
        We: "Wednesday",
        Th: "Thursday",
        Fr: "Friday",
        Sa: "Saturday",
        Su: "Sunday",
      };
      const [open, close] = (hours ?? "").split("-");
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: dayMap[day] ?? day,
        opens: open,
        closes: close,
      };
    }),
  };

  if (salon.geo) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: salon.geo.latitude,
      longitude: salon.geo.longitude,
    };
  }

  if (salon.social) {
    schema.sameAs = [
      salon.social.instagram,
      salon.social.facebook,
      salon.social.tiktok,
    ].filter(Boolean);
  }

  return schema;
}

/**
 * Organization schema. Use on homepage.
 */
export function organizationSchema(salon: SalonInfo, baseUrl: string) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: salon.name,
    description: salon.description,
    url: baseUrl,
    telephone: salon.phone,
    email: salon.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: salon.address.street,
      addressLocality: salon.address.city,
      addressRegion: salon.address.state,
      postalCode: salon.address.zip,
    },
  };
  if (salon.social) {
    schema.sameAs = [
      salon.social.instagram,
      salon.social.facebook,
      salon.social.tiktok,
    ].filter(Boolean);
  }
  return schema;
}

/**
 * Service schema for per-service pages.
 */
export function serviceSchema(
  service: Service,
  salon: SalonInfo,
  baseUrl: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "BeautySalon",
      name: salon.name,
    },
    areaServed: {
      "@type": "City",
      name: salon.address.city,
    },
    url: `${baseUrl}/services/${service.slug}`,
  };
}

/**
 * FAQ schema for FAQ sections.
 */
export function faqSchema(items: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * Person schema for team/stylist pages.
 */
export function personSchema(member: TeamMember, salon: SalonInfo, baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.title,
    description: member.bio,
    worksFor: {
      "@type": "BeautySalon",
      name: salon.name,
    },
    url: `${baseUrl}/team#${member.slug}`,
  };
}
