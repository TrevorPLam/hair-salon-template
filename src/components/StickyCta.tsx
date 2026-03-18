"use client";

import { salon } from "@/lib/site-data";

export function StickyCta() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-3 md:hidden bg-white/95 dark:bg-neutral-900/95 border-t border-neutral-200 dark:border-neutral-800 backdrop-blur supports-[backdrop-filter]:bg-white/90 dark:supports-[backdrop-filter]:bg-neutral-900/90">
      <a
        href={salon.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-semibold py-3 text-center text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
      >
        Book now
      </a>
    </div>
  );
}
