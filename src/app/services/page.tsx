import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/site-data";

export const metadata = {
  title: "Services",
  description:
    "Explore our hair services: cuts, color, balayage, treatments, and more. Book online.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-2">
        Services
      </h1>
      <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-10 max-w-2xl">
        We offer a full range of hair services. Each service includes a consultation to ensure the best result for you.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} primaryBook />
        ))}
      </div>
    </div>
  );
}
