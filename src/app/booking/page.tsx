import { salon } from "@/lib/site-data";

export const metadata = {
  title: "Book online",
  description: `Book your appointment at ${salon.name}. Choose your service and stylist, pick a time that works.`,
};

export default function BookingPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 text-center">
      <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">
        Book your appointment
      </h1>
      <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
        You&apos;ll be taken to our booking system to choose your service, stylist, and time. Book 24/7.
      </p>
      <a
        href={salon.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-lg bg-amber-700 px-8 py-4 font-semibold text-white hover:bg-amber-800 transition-colors text-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
      >
        Go to booking
      </a>
      <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-500">
        Opens in a new tab. If you prefer to book by phone, call us at{" "}
        <a href={`tel:${salon.phone.replace(/\D/g, "")}`} className="text-amber-700 dark:text-amber-500 hover:underline">
          {salon.phone}
        </a>
        .
      </p>
    </div>
  );
}
