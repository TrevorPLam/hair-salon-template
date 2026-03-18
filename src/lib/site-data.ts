import type {
  SalonInfo,
  Service,
  TeamMember,
  PortfolioItem,
  Testimonial,
  FAQItem,
} from "./content-model";

export const salon: SalonInfo = {
  name: "Luxe Hair Studio",
  tagline: "Premium cuts and color in your neighborhood",
  description:
    "Luxe Hair Studio is a full-service salon specializing in cuts, color, balayage, and treatments. Our stylists are certified and committed to making you look and feel your best.",
  address: {
    street: "123 Main Street",
    city: "Your City",
    state: "ST",
    zip: "12345",
  },
  phone: "(555) 123-4567",
  email: "hello@luxehair.example",
  bookingUrl: "https://example-booking.com/luxe-hair",
  openingHours: [
    "Mo 09:00-18:00",
    "Tu 09:00-18:00",
    "We 09:00-18:00",
    "Th 09:00-20:00",
    "Fr 09:00-20:00",
    "Sa 09:00-17:00",
  ],
  priceRange: "$$",
  social: {
    instagram: "https://instagram.com/luxehairstudio",
    facebook: "https://facebook.com/luxehairstudio",
  },
};

export const services: Service[] = [
  {
    id: "1",
    slug: "balayage",
    name: "Balayage",
    shortDescription: "Hand-painted highlights for a natural, sun-kissed look.",
    description:
      "Our balayage technique creates soft, dimensional color with a natural grow-out. Perfect for low-maintenance clients who want noticeable but effortless style. We use premium color and tailor the placement to your face shape and lifestyle.",
    duration: 180,
    price: "From $185",
    category: "color",
  },
  {
    id: "2",
    slug: "haircut",
    name: "Women's Cut & Style",
    shortDescription: "Precision cut and blow-dry tailored to your hair type.",
    description:
      "A customized cut based on your hair type, face shape, and lifestyle. Includes wash, cut, and finish. We'll recommend the right products to maintain your look at home.",
    duration: 60,
    price: "From $75",
    category: "cut",
  },
  {
    id: "3",
    slug: "color-treatment",
    name: "Full Color",
    shortDescription: "Single-process color or root touch-up for lasting coverage.",
    description:
      "Full coverage color or root touch-up using professional products. We match your desired shade and ensure even, long-lasting results with proper aftercare guidance.",
    duration: 90,
    price: "From $95",
    category: "color",
  },
  {
    id: "4",
    slug: "treatment",
    name: "Deep Conditioning Treatment",
    shortDescription: "Repair and hydrate with a professional mask.",
    description:
      "Intensive treatment to restore moisture and strength. Ideal for damaged, dry, or chemically treated hair. Leaves hair soft, shiny, and manageable.",
    duration: 30,
    price: "From $45",
    category: "treatment",
  },
];

export const team: TeamMember[] = [
  {
    id: "1",
    slug: "jordan-smith",
    name: "Jordan Smith",
    title: "Senior Stylist & Color Specialist",
    bio: "Jordan has over 10 years of experience in cuts and color. Specializing in balayage and lived-in color.",
    specializations: ["Balayage", "Color", "Women's Cuts"],
  },
  {
    id: "2",
    slug: "sam-rivera",
    name: "Sam Rivera",
    title: "Stylist",
    bio: "Sam loves creating wearable, easy-to-style looks that fit busy lifestyles.",
    specializations: ["Cuts", "Blowouts", "Treatments"],
  },
];

export const portfolio: PortfolioItem[] = [
  {
    id: "1",
    title: "Balayage transformation",
    description: "Natural sun-kissed highlights with face-framing dimension.",
    image: "/images/portfolio/balayage-1.jpg",
    serviceSlug: "balayage",
    stylistSlug: "jordan-smith",
  },
  {
    id: "2",
    title: "Blunt bob with movement",
    description: "Precision cut with soft layers for movement.",
    image: "/images/portfolio/cut-1.jpg",
    serviceSlug: "haircut",
  },
  {
    id: "3",
    title: "Rich brunette color",
    description: "Full color with subtle dimension.",
    image: "/images/portfolio/color-1.jpg",
    serviceSlug: "color-treatment",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "Best balayage I've ever had. Jordan listened to what I wanted and delivered exactly that. Will definitely be back.",
    authorName: "Maria K.",
    rating: 5,
  },
  {
    id: "2",
    quote:
      "The whole team is so welcoming and my cut always looks great. Easy to book online too.",
    authorName: "Chris T.",
    rating: 5,
  },
];

export const faqs: FAQItem[] = [
  {
    id: "1",
    question: "Do I need to book in advance?",
    answer:
      "We recommend booking in advance, especially for color services and weekends. You can book online 24/7 or call during business hours.",
  },
  {
    id: "2",
    question: "What is your cancellation policy?",
    answer:
      "We ask for at least 24 hours notice to cancel or reschedule. Late cancellations may be subject to a fee. See our full policy on the booking page.",
  },
  {
    id: "3",
    question: "Do you offer consultations?",
    answer:
      "Yes. For major color changes or new clients, we offer a complimentary 15-minute consultation. Book a consultation slot online or call to arrange.",
  },
];
