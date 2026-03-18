import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialBlock } from "@/components/TestimonialBlock";
import { FAQBlock } from "@/components/FAQBlock";
import { JsonLd } from "@/components/JsonLd";
import { salon, services, testimonials, faqs } from "@/lib/site-data";
import { faqSchema } from "@/lib/schema";

export default function HomePage() {
  const featuredServices = services.slice(0, 3);
  const trustItems = ["Certified stylists", "Easy online booking", "5-star reviews"];
  const faqStructured = faqSchema(faqs);

  return (
    <>
      <JsonLd data={faqStructured} />
      <Hero trustItems={trustItems} />
      <section className="py-16 bg-white dark:bg-neutral-900" aria-labelledby="services-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="services-heading" className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
            Our services
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8 max-w-2xl">
            From cuts and color to treatments, we offer a full range of services.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} primaryBook />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-lg border border-neutral-300 dark:border-neutral-600 px-6 py-3 font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
            >
              View all services
            </Link>
          </div>
        </div>
      </section>
      <FAQBlock items={faqs} />
      <section className="py-16 bg-neutral-50 dark:bg-neutral-800/30" aria-labelledby="testimonials-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="testimonials-heading" className="text-3xl font-bold text-neutral-900 dark:text-white mb-8">
            What our clients say
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {testimonials.map((t) => (
              <TestimonialBlock key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-white dark:bg-neutral-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Ready to book?
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6 max-w-xl mx-auto">
            Schedule your appointment online anytime. We can&apos;t wait to see you.
          </p>
          <a
            href={salon.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-amber-700 px-8 py-3 font-semibold text-white hover:bg-amber-800 transition-colors"
          >
            Book your appointment
          </a>
        </div>
      </section>
    </>
  );
}
