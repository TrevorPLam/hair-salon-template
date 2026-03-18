import { notFound } from "next/navigation";
import Link from "next/link";
import { services } from "@/lib/site-data";
import { salon } from "@/lib/site-data";
import { getBaseUrl } from "@/lib/config";
import { serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.shortDescription,
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const baseUrl = getBaseUrl();
  const serviceStructured = serviceSchema(service, salon, baseUrl);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <JsonLd data={serviceStructured} />
      <nav className="mb-8 text-sm text-neutral-500 dark:text-neutral-400 text-sm text-neutral-500 dark:text-neutral-400">
        <Link href="/services" className="hover:text-amber-700 dark:hover:text-amber-500">
          Services
        </Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-700 dark:text-neutral-300">{service.name}</span>
      </nav>
      <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-2">
        {service.name}
      </h1>
      <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-4">
        {service.shortDescription}
      </p>
      <p className="text-neutral-700 dark:text-neutral-300 mb-6">
        {service.description}
      </p>
      <dl className="grid grid-cols-2 gap-2 text-sm mb-8">
        <dt className="text-neutral-500 dark:text-neutral-400">Duration</dt>
        <dd className="font-medium text-neutral-900 dark:text-white">{service.duration} min</dd>
        <dt className="text-neutral-500 dark:text-neutral-400">Price</dt>
        <dd className="font-medium text-neutral-900 dark:text-white">{service.price}</dd>
      </dl>
      <div className="flex flex-wrap gap-4">
        <a
          href={salon.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-amber-700 px-6 py-3 font-semibold text-white hover:bg-amber-800 transition-colors"
        >
          Book this service
        </a>
        <Link
          href="/services"
          className="inline-flex items-center justify-center rounded-lg border border-neutral-300 dark:border-neutral-600 px-6 py-3 font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
        >
          View all services
        </Link>
      </div>
    </div>
  );
}
