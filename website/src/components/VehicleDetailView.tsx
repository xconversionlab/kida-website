"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BRAND, whatsappUrl } from "@/lib/brand";
import { VEHICLE_CATEGORIES, type VehicleCategory } from "@/lib/vehicles";
import { VehicleIllustration } from "./BrandMark";
import { useLocale } from "./LocaleProvider";
import { MediaFrame } from "./MediaFrame";

export function VehicleDetailView({ vehicle }: { vehicle: VehicleCategory }) {
  const { locale } = useLocale();
  const others = VEHICLE_CATEGORIES.filter((v) => v.id !== vehicle.id);

  return (
    <div className="kida-rise mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <Link href="/ride" className="hover:text-ink">Ride with Kida</Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink font-medium">{vehicle.name[locale]}</span>
      </div>

      <div className="mt-6 grid items-stretch gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col justify-between">
          <div>
            <VehicleIllustration id={vehicle.id} className="h-12 w-24 text-ink" />
            <h1 className="mt-4 font-display text-4xl text-ink sm:text-5xl">
              {vehicle.name[locale]}
            </h1>
            <p className="mt-2 text-sm font-medium text-primary">{vehicle.kicker[locale]}</p>
            <p className="mt-5 text-base leading-relaxed text-muted">{vehicle.summary[locale]}</p>
            <p className="mt-4 text-sm text-muted">{vehicle.coverageNote[locale]}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl(`Hello KIDA CABS, I would like information on ${vehicle.name.en} rides.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-ink hover:bg-primary/90"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Book via WhatsApp
            </a>
            <a
              href={BRAND.contactTel}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-line bg-surface px-5 text-sm font-semibold text-ink tabular hover:border-ink/30"
            >
              <Phone className="size-4 text-accent" aria-hidden="true" />
              Call {BRAND.contactDisplay}
            </a>
            <a
              href={BRAND.appPrototypeUrl}
              className="inline-flex min-h-12 items-center gap-1.5 rounded-xl border border-line bg-paper px-5 text-sm font-semibold text-ink hover:border-ink/30"
            >
              Preview in Ride App
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <MediaFrame src={vehicle.image} alt={vehicle.imageAlt} className="aspect-[4/3] lg:h-full" priority />
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl text-ink">Ideal Journeys in Maharashtra</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
            {vehicle.idealFor[locale].map((item) => (
              <li key={item} className="flex items-start gap-3 border-b border-line/70 pb-3 last:border-b-0 last:pb-0">
                <span className="text-primary" aria-hidden="true">—</span>
                <span className="text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-primary">
            <ShieldCheck className="size-5" aria-hidden="true" />
            <h2 className="font-display text-2xl text-ink">Safety &amp; Verification</h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
            {vehicle.safetyHighlights[locale].map((item) => (
              <li key={item} className="flex items-start gap-3 border-b border-line/70 pb-3 last:border-b-0 last:pb-0">
                <span className="text-primary" aria-hidden="true">—</span>
                <span className="text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 border-t border-line pt-10">
        <h2 className="font-display text-2xl text-ink">Explore Other Vehicle Categories</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-primary/50"
            >
              <VehicleIllustration id={item.id} className="kida-vehicle-motion h-9 w-16 text-ink" />
              <p className="mt-3 font-display text-xl text-ink">{item.name[locale]}</p>
              <p className="mt-1 text-xs text-muted tabular">Up to {item.seats} passengers</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                View details
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
