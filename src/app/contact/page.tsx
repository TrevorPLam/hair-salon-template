import { salon } from "@/lib/site-data";

export const metadata = {
  title: "Contact",
  description: `Contact ${salon.name}. Address, hours, phone, and directions.`,
};

const addressLine = [
  salon.address.street,
  `${salon.address.city}, ${salon.address.state} ${salon.address.zip}`,
].join(", ");

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-2">
        Contact us
      </h1>
      <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-10">
        Get in touch or stop by. We&apos;re happy to answer questions and help you book.
      </p>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
            Location & hours
          </h2>
          <address className="text-neutral-600 dark:text-neutral-400 not-italic space-y-2">
            <p>{salon.address.street}</p>
            <p>
              {salon.address.city}, {salon.address.state} {salon.address.zip}
            </p>
            <p className="pt-2">
              <a
                href={`tel:${salon.phone.replace(/\D/g, "")}`}
                className="text-amber-700 dark:text-amber-500 hover:underline font-medium"
              >
                {salon.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${salon.email}`}
                className="text-amber-700 dark:text-amber-500 hover:underline"
              >
                {salon.email}
              </a>
            </p>
          </address>
          <div className="mt-4">
            <h3 className="font-medium text-neutral-900 dark:text-white mb-2">Hours</h3>
            <ul className="text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
              {salon.openingHours.map((line) => {
                const [day, hours] = line.split(" ");
                const dayNames: Record<string, string> = {
                  Mo: "Monday",
                  Tu: "Tuesday",
                  We: "Wednesday",
                  Th: "Thursday",
                  Fr: "Friday",
                  Sa: "Saturday",
                  Su: "Sunday",
                };
                return (
                  <li key={line}>
                    {dayNames[day] ?? day}: {hours?.replace("-", " – ") ?? ""}
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-500">
            Parking available nearby. See our booking page for cancellation and late-arrival policies.
          </p>
        </div>
        <div>
          <div className="aspect-video rounded-xl bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center">
            <p className="text-neutral-500 dark:text-neutral-400 text-sm">
              Embed your Google Map here
            </p>
          </div>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-500">
            Add your Google Map embed URL in the template. Use the same address as above for directions.
          </p>
        </div>
      </div>
      <div className="mt-10 pt-10 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
          Send a message
        </h2>
        <form
          className="max-w-xl space-y-4"
          action="#"
          method="post"
          aria-label="Contact form"
        >
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              required
              className="w-full rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 px-3 py-2 text-neutral-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              required
              className="w-full rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 px-3 py-2 text-neutral-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              className="w-full rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 px-3 py-2 text-neutral-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          <p className="text-sm text-neutral-500 dark:text-neutral-500">
            This is a template form. Connect it to your form backend (e.g. Formspree, Netlify Forms, or your API) before launch.
          </p>
          <button
            type="submit"
            className="rounded-lg bg-amber-700 px-6 py-2 font-medium text-white hover:bg-amber-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
          >
            Send message
          </button>
        </form>
      </div>
    </div>
  );
}
