import Link from "next/link";
import { salon } from "@/lib/site-data";

const addressLine = [
  salon.address.street,
  `${salon.address.city}, ${salon.address.state} ${salon.address.zip}`,
].join(", ");

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">
              {salon.name}
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {salon.tagline}
            </p>
          </div>
          <div>
            <h4 className="font-medium text-neutral-900 dark:text-white mb-2">
              Contact
            </h4>
            <address className="text-sm text-neutral-600 dark:text-neutral-400 not-italic">
              <p>{salon.address.street}</p>
              <p>
                {salon.address.city}, {salon.address.state} {salon.address.zip}
              </p>
              <p>
                <a
                  href={`tel:${salon.phone.replace(/\D/g, "")}`}
                  className="hover:text-amber-700 dark:hover:text-amber-500"
                >
                  {salon.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${salon.email}`}
                  className="hover:text-amber-700 dark:hover:text-amber-500"
                >
                  {salon.email}
                </a>
              </p>
            </address>
          </div>
          <div>
            <h4 className="font-medium text-neutral-900 dark:text-white mb-2">
              Quick links
            </h4>
            <ul className="space-y-1 text-sm">
              <li>
                <Link
                  href="/services"
                  className="text-neutral-600 dark:text-neutral-400 hover:text-amber-700 dark:hover:text-amber-500"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  className="text-neutral-600 dark:text-neutral-400 hover:text-amber-700 dark:hover:text-amber-500"
                >
                  Book online
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-neutral-600 dark:text-neutral-400 hover:text-amber-700 dark:hover:text-amber-500"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-neutral-900 dark:text-white mb-2">
              Policies
            </h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Cancellation and late-arrival policies apply. See booking page for
              details.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-neutral-500 dark:text-neutral-500">
          <p>© {new Date().getFullYear()} {salon.name}. All rights reserved.</p>
          {salon.social && (
            <div className="flex gap-4">
              {salon.social.instagram && (
                <a
                  href={salon.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-700 dark:hover:text-amber-500"
                >
                  Instagram
                </a>
              )}
              {salon.social.facebook && (
                <a
                  href={salon.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-700 dark:hover:text-amber-500"
                >
                  Facebook
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
