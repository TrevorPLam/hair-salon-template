import type { Testimonial } from "@/lib/content-model";

interface TestimonialBlockProps {
  testimonial: Testimonial;
}

export function TestimonialBlock({ testimonial }: TestimonialBlockProps) {
  return (
    <blockquote className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-6">
      {testimonial.rating != null && (
        <div className="flex gap-0.5 mb-2" aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={
                i < testimonial.rating!
                  ? "text-amber-500"
                  : "text-neutral-200 dark:text-neutral-600"
              }
            >
              ★
            </span>
          ))}
        </div>
      )}
      <p className="text-neutral-700 dark:text-neutral-300">&ldquo;{testimonial.quote}&rdquo;</p>
      <footer className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">
        — {testimonial.authorName}
      </footer>
    </blockquote>
  );
}
