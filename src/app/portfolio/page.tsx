import Link from "next/link";
import { portfolio, services } from "@/lib/site-data";
import { salon } from "@/lib/site-data";

export const metadata = {
  title: "Portfolio",
  description: "See our work: cuts, color, balayage, and more. Real results from our stylists.",
};

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-2">
        Our work
      </h1>
      <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-10 max-w-2xl">
        Real results from our stylists. Filter by service or browse our latest work.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.map((item) => {
          const service = item.serviceSlug
            ? services.find((s) => s.slug === item.serviceSlug)
            : null;
          return (
            <article
              key={item.id}
              className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 overflow-hidden"
            >
              <div className="aspect-[4/5] bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center">
                <span className="text-neutral-400 dark:text-neutral-500 text-sm">
                  Placeholder image
                </span>
              </div>
              <div className="p-4">
                <h2 className="font-semibold text-neutral-900 dark:text-white">
                  {item.title}
                </h2>
                {item.description && (
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.description}
                  </p>
                )}
                {service && (
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-2 inline-block text-sm font-medium text-amber-700 dark:text-amber-500 hover:underline"
                  >
                    {service.name}
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-10 text-center">
        <a
          href={salon.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-amber-700 px-6 py-3 font-semibold text-white hover:bg-amber-800 transition-colors"
        >
          Book your appointment
        </a>
      </div>
    </div>
  );
}
