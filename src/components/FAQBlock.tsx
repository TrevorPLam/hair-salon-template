"use client";

import { useState } from "react";
import type { FAQItem } from "@/lib/content-model";

interface FAQBlockProps {
  items: FAQItem[];
  /** Optional heading */
  heading?: string;
}

export function FAQBlock({ items, heading = "Frequently asked questions" }: FAQBlockProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="py-12" aria-label="FAQ">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-8">
          {heading}
        </h2>
        <ul className="space-y-2">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <li
                key={item.id}
                className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 overflow-hidden"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left font-medium text-neutral-900 dark:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  id={`faq-question-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  {item.question}
                  <span
                    className={`shrink-0 text-neutral-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-answer-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${item.id}`}
                  className={`overflow-hidden transition-all ${isOpen ? "max-h-96" : "max-h-0"}`}
                >
                  <p className="px-4 pb-3 pt-0 text-neutral-600 dark:text-neutral-400 text-sm">
                    {item.answer}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
