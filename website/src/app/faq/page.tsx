"use client";

import { useState } from "react";
import Link from "next/link";
import { FAQ_ITEMS } from "@/lib/faq";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";

export default function FaqPage() {
  const [category, setCategory] = useState<"all" | FaqItem["category"]>("all");
  const filtered = category === "all" ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === category);

  return (
    <div className="kida-rise mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-xs font-semibold text-primary">Help &amp; Guidance</p>
      <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
        Frequently Asked Questions
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted">
        Direct, transparent information about KIDA CABS&apos; Maharashtra launch on January 1, 2027, vehicle categories, Captain registration, and safety.
      </p>

      <div className="mt-8 flex flex-wrap gap-1 rounded-xl border border-line bg-surface p-1 w-fit">
        {(
          [
            { id: "all", label: "All topics" },
            { id: "riders", label: "Riders" },
            { id: "captains", label: "Captains" },
            { id: "safety", label: "Safety" },
            { id: "launch", label: "Launch" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCategory(tab.id)}
            className={`min-h-9 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              category === tab.id ? "bg-primary text-primary-ink" : "text-muted hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        <FaqAccordion items={filtered} />
      </div>

      <div className="mt-10 flex flex-wrap gap-3 border-t border-line pt-8 text-sm">
        <Link href="/support/customer" className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 font-semibold text-primary-ink">
          Customer Support
        </Link>
        <Link href="/support/captain" className="inline-flex min-h-11 items-center rounded-xl border border-line bg-surface px-5 font-semibold text-ink">
          Captain Support
        </Link>
      </div>
    </div>
  );
}
