import { salon } from "@/lib/site-data";

export const metadata = {
  title: "About us",
  description: salon.description,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-6">
        About {salon.name}
      </h1>
      <p className="text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6">
        {salon.description}
      </p>
      <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
        Our mission is to make every client leave feeling confident and refreshed. We use premium products and stay up to date on the latest techniques so you get results that last.
      </p>
      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
          Why choose us
        </h2>
        <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
          <li className="flex items-start gap-2">
            <span className="text-amber-500 mt-0.5">•</span>
            Certified stylists with ongoing education
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-500 mt-0.5">•</span>
            Easy online booking 24/7
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-500 mt-0.5">•</span>
            Transparent pricing and clear policies
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-500 mt-0.5">•</span>
            A welcoming, inclusive environment
          </li>
        </ul>
      </section>
    </div>
  );
}
