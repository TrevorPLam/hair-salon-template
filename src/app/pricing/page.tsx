import Link from "next/link";
import { services } from "@/lib/site-data";
import { salon } from "@/lib/site-data";

export const metadata = {
  title: "Pricing",
  description: "Transparent pricing for cuts, color, treatments, and more. Book online.",
};

const categoryLabels: Record<string, string> = {
  cut: "Cuts & styling",
  color: "Color",
  treatment: "Treatments",
  styling: "Styling",
  specialty: "Specialty",
};

export default function PricingPage() {
  const byCategory = services.reduce<Record<string, typeof services>>((acc, s) => {
    const cat = categoryLabels[s.category] ?? s.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(s);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-2">
        Pricing
      </h1>
      <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-10">
        Clear pricing so you know what to expect. Prices may vary by stylist and hair length.
      </p>
      <div className="space-y-10">
        {Object.entries(byCategory).map(([category, items]) => (
          <section key={category} aria-labelledby={`category-${category}`}>
            <h2 id={`category-${category}`} className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              {category}
            </h2>
            <ul className="rounded-xl border border-neutral-200 dark:border-neutral-700 divide-y divide-neutral-200 dark:divide-neutral-700 overflow-hidden bg-white dark:bg-neutral-900">
              {items.map((service) => (
                <li
                  key={service.id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4 py-3"
                >
                  <div>
                    <span className="font-medium text-neutral-900 dark:text-white">
                      {service.name}
                    </span>
                    <span className="text-neutral-500 dark:text-neutral-400 text-sm sm:ml-2">
                      {service.duration} min
                    </span>
                  </div>
                  <span className="font-medium text-neutral-700 dark:text-neutral-300">
                    {service.price}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-10 text-center">
        <a
          href={salon.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-amber-700 px-6 py-3 font-semibold text-white hover:bg-amber-800 transition-colors"
        >
          Book now
        </a>
        <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">
          <Link href="/contact" className="hover:text-amber-700 dark:hover:text-amber-500">
            Questions? Contact us
          </Link>
        </p>
      </div>
    </div>
  );
}
