import { team } from "@/lib/site-data";
import { salon } from "@/lib/site-data";
import { getBaseUrl } from "@/lib/config";
import { personSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";

export const metadata = {
  title: "Our team",
  description: "Meet our stylists and color specialists. Book with your favorite stylist online.",
};

export default function TeamPage() {
  const baseUrl = getBaseUrl();
  const personSchemas = team.map((member) => personSchema(member, salon, baseUrl));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <JsonLd data={personSchemas} />
      <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-2">
        Our team
      </h1>
      <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-10 max-w-2xl">
        Get to know our stylists. Each brings unique expertise and a passion for making you look your best.
      </p>
      <div className="grid gap-8 sm:grid-cols-2">
        {team.map((member) => (
          <article
            key={member.id}
            className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-6"
          >
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
              {member.name}
            </h2>
            <p className="text-amber-700 dark:text-amber-500 font-medium text-sm mt-0.5">
              {member.title}
            </p>
            <p className="mt-3 text-neutral-600 dark:text-neutral-400 text-sm">
              {member.bio}
            </p>
            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-500">
              Specialties: {member.specializations.join(", ")}
            </p>
            <div className="mt-4">
              <a
                href={member.bookingUrl ?? salon.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-amber-700 px-4 py-2 text-sm font-medium text-white hover:bg-amber-800 transition-colors"
              >
                Book with {member.name.split(" ")[0]}
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
