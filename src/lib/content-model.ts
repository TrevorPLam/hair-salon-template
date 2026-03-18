/**
 * Content model for the hair salon marketing template.
 * Customize these types and data for your salon.
 */

export interface SalonInfo {
  name: string;
  tagline: string;
  description: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  phone: string;
  email: string;
  /** URL to your booking system (Vagaro, Schedulicity, Square, etc.) */
  bookingUrl: string;
  /** Business hours for display and schema */
  openingHours: string[];
  /** Price range e.g. "$$" for schema */
  priceRange?: string;
  /** Social profile URLs */
  social?: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  };
  /** Coordinates for map/schema (optional) */
  geo?: { latitude: number; longitude: number };
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  /** Duration in minutes */
  duration: number;
  /** Price as string for display (e.g. "From $85" or "$120") */
  price: string;
  category: "cut" | "color" | "treatment" | "styling" | "specialty";
  /** Optional image path for card/list */
  image?: string;
  /** Optional before/after or result image for service page */
  resultImage?: string;
}

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  title: string;
  bio: string;
  image?: string;
  /** Specializations for display and SEO */
  specializations: string[];
  /** Optional link to book with this stylist (provider-specific URL) */
  bookingUrl?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description?: string;
  image: string;
  /** Slug of the related service for filtering/linking */
  serviceSlug?: string;
  /** Optional stylist slug */
  stylistSlug?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  /** Optional: "Jane D." for privacy */
  authorInitials?: string;
  rating?: number;
  image?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
