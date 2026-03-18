# Marketing-First Hair Salon Website Template

A conversion-focused, marketing-first website template for hair salons. Built with Next.js 15 (App Router), TypeScript, and Tailwind CSS. Designed for clarity, trust, and booking conversion with local SEO and schema markup built in.

## Features

- **Marketing-first layout**: Hero with primary/secondary CTAs, trust indicators, sticky “Book now” on mobile
- **Pages**: Home, Services (index + per-service), Team, Portfolio, Pricing, About, Contact, Booking
- **Content model**: Centralized salon info, services, team, portfolio, testimonials, FAQs in `src/lib/site-data.ts`
- **JSON-LD schema**: LocalBusiness/BeautySalon, Organization, Service (per page), FAQPage, Person (team)
- **Mobile-first**: Responsive layout, thumb-friendly tap targets, sticky CTA on small screens
- **Booking**: Template links to your booking URL (Vagaro, Schedulicity, Square Appointments, etc.); no built-in booking engine

## Getting started

### Prerequisites

- Node.js 18+
- npm, pnpm, or yarn

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

## Customization

### 1. Salon content

Edit **`src/lib/site-data.ts`**:

- **`salon`**: Name, tagline, description, address, phone, email, **booking URL**, hours, price range, social links, optional geo
- **`services`**: Add/edit services (slug, name, descriptions, duration, price, category)
- **`team`**: Stylist name, title, bio, specializations, optional per-stylist booking URL
- **`portfolio`**: Gallery items (title, description, image path, optional service/stylist slug)
- **`testimonials`**: Quote, author name, optional rating
- **`faqs`**: Question/answer pairs (used for FAQ section and FAQ schema)

**Important:** Set `salon.bookingUrl` to your real booking system URL (e.g. `https://vagaro.com/your-salon`).

### 2. Site URL for SEO and schema

Set **`NEXT_PUBLIC_SITE_URL`** to your production URL so canonical links and JSON-LD use the correct domain:

```env
# .env.local (create this file; do not commit)
NEXT_PUBLIC_SITE_URL=https://yoursalon.com
```

### 3. Images

- **Portfolio**: Replace placeholders in `portfolio[].image` with paths under `public/` (e.g. `/images/portfolio/balayage-1.jpg`). Use Next.js `Image` when you add real images for optimization.
- **Team**: Optional `team[].image` for stylist photos.
- **Hero**: The Hero component does not include an image by default; you can add a background or inline image in `src/components/Hero.tsx`.

### 4. Contact form

The Contact page includes a placeholder form. Connect it to your backend or a service (e.g. Formspree, Netlify Forms, or your API) by changing the form `action` and optionally `method`.

### 5. Map

On the Contact page, replace the “Embed your Google Map here” block with your Google Map embed iframe or component.

### 6. Styling

- Global styles and CSS variables: **`src/app/globals.css`**
- Tailwind theme: **`tailwind.config.ts`**
- Primary CTA color is amber (e.g. `bg-amber-700`); search for `amber` to restyle.

## Project structure

```
src/
  app/              # App Router pages and layout
  components/       # Reusable UI (Hero, ServiceCard, FAQBlock, layout, etc.)
  lib/              # Content model, site data, schema helpers, config
public/             # Static assets (add images here)
```

## Schema and SEO

- **LocalBusiness / BeautySalon** and **Organization**: Injected in the root layout (all pages).
- **Service**: On each `/services/[slug]` page.
- **FAQPage**: On the homepage (FAQ section).
- **Person**: On the Team page (one per team member).

Validate with [Google Rich Results Test](https://search.google.com/test/rich-results) and [Schema.org Validator](https://validator.schema.org/). Ensure NAP (name, address, phone) matches your Google Business Profile.

## Performance

- Next.js App Router with React Server Components by default
- Geist font loaded via `next/font` for minimal layout shift
- Tailwind for small CSS footprint
- Add real images with `next/image` and appropriate sizes for better LCP

## License

Use as a template for your salon or client projects. Adjust branding and content as needed.
