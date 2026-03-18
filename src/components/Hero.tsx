import Link from "next/link";
import { salon } from "@/lib/site-data";

interface HeroProps {
  headline?: string;
  subline?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** 2-4 trust items: e.g. "500+ happy clients", "Award winning" */
  trustItems?: string[];
}

export function Hero({
  headline = salon.tagline,
  subline = salon.description,
  primaryCta = { label: "Book now", href: salon.bookingUrl },
  secondaryCta = { label: "View services", href: "/services" },
  trustItems = ["Certified stylists", "Easy online booking", "5-star reviews"],
}: HeroProps) {
  return (
    <section
      className="relative overflow-hidden bg-neutral-100 dark:bg-neutral-800/50"
      aria-label="Welcome"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-6xl">
            {headline}
          </h1>
          <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
            {subline}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={primaryCta.href}
              target={primaryCta.href.startsWith("http") ? "_blank" : undefined}
              rel={
                primaryCta.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="inline-flex items-center justify-center rounded-lg bg-amber-700 px-6 py-3 font-semibold text-white hover:bg-amber-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              {primaryCta.label}
            </a>
            <Link
              href={secondaryCta.href}
              className="inline-flex items-center justify-center rounded-lg border border-neutral-300 dark:border-neutral-600 px-6 py-3 font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              {secondaryCta.label}
            </Link>
          </div>
          {trustItems.length > 0 && (
            <ul
              className="mt-10 flex flex-wrap gap-6 text-sm text-neutral-600 dark:text-neutral-400"
              aria-label="Trust indicators"
            >
              {trustItems.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-amber-500"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
