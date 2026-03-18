import Link from "next/link";
import type { Service } from "@/lib/content-model";
import { salon } from "@/lib/site-data";

interface ServiceCardProps {
  service: Service;
  /** If true, CTA goes to booking; otherwise "Learn more" to service page */
  primaryBook?: boolean;
}

export function ServiceCard({ service, primaryBook = false }: ServiceCardProps) {
  return (
    <article className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="p-5">
        <h3 className="font-semibold text-lg text-neutral-900 dark:text-white">
          {service.name}
        </h3>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
          {service.shortDescription}
        </p>
        <p className="mt-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {service.price} · {service.duration} min
        </p>
        <div className="mt-4 flex gap-3">
          {primaryBook ? (
            <>
              <a
                href={salon.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-amber-700 px-4 py-2 text-sm font-medium text-white hover:bg-amber-800 transition-colors"
              >
                Book now
              </a>
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center justify-center rounded-md border border-neutral-300 dark:border-neutral-600 px-4 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                Learn more
              </Link>
            </>
          ) : (
            <>
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center justify-center rounded-md bg-amber-700 px-4 py-2 text-sm font-medium text-white hover:bg-amber-800 transition-colors"
              >
                Learn more
              </Link>
              <a
                href={salon.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-neutral-300 dark:border-neutral-600 px-4 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                Book
              </a>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
