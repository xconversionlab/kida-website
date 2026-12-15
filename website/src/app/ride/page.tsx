"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BRAND, whatsappUrl } from "@/lib/brand";
import { VEHICLE_CATEGORIES } from "@/lib/vehicles";
import { AppDownloadSection } from "@/components/AppDownloadSection";
import { VehicleIllustration } from "@/components/BrandMark";
import { useLocale } from "@/components/LocaleProvider";
import { MediaFrame } from "@/components/MediaFrame";

export default function RidePage() {
  const { locale } = useLocale();

  return (
    <div className="kida-rise">
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-primary">
                Customer Mobility Portal · {BRAND.market}
              </p>
              <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
                Ride with Kida across cities, towns, and villages.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                Whether you prefer the Kida mobile app (launching {BRAND.launchDate}), WhatsApp booking assistance, or speaking directly with our desk on {BRAND.contactDisplay}, every ride connects you with a verified vehicle category.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl("Hello KIDA CABS, I would like ride booking assistance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-ink hover:bg-primary/90"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp Booking Assistance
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
                Open Kida customer portal
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <MediaFrame
            src="/images/hero-maharashtra.jpg"
            alt="Maharashtra urban road with compact hatchback cab and auto-rickshaw"
            className="aspect-[16/10] lg:h-full"
            priority
          />
        </div>
      </section>

      <section className="border-t border-line bg-surface py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl text-ink">Available Ride Categories</h2>
              <p className="mt-2 text-sm text-muted">
                Select a category supported by the Kida platform to view seating, urban and village suitability, and safety highlights.
              </p>
            </div>
            <Link href="/locations" className="text-sm font-semibold text-primary hover:underline">
              Check Maharashtra locations
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VEHICLE_CATEGORIES.map((vehicle) => (
              <Link
                key={vehicle.id}
                href={vehicle.href}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-paper/45 p-6 transition-colors hover:border-primary/50 hover:bg-surface"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <VehicleIllustration id={vehicle.id} className="kida-vehicle-motion h-10 w-18 text-ink" />
                    <span className="text-xs font-medium tabular text-muted">
                      Up to {vehicle.seats} {vehicle.seats === 1 ? "rider" : "riders"}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-ink">{vehicle.name[locale]}</h3>
                  <p className="mt-1 text-xs text-muted">{vehicle.kicker[locale]}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{vehicle.summary[locale]}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  View {vehicle.name.en}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AppDownloadSection />

      <section className="border-t border-line bg-surface py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-paper/40 p-6">
            <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
            <h3 className="mt-3 font-display text-xl text-ink">Rider Safety Guidance</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Always match the Captain name and vehicle plate before boarding, and never share OTPs, UPI PINs, or card CVVs.
            </p>
            <Link href="/safety" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
              Read Safety Guidelines
            </Link>
          </div>
          <div className="rounded-2xl border border-line bg-paper/40 p-6">
            <MessageCircle className="size-5 text-primary" aria-hidden="true" />
            <h3 className="mt-3 font-display text-xl text-ink">Service Availability</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Phase 1 commercial launch begins {BRAND.launchDate} across Maharashtra, prioritizing landmark pickups for towns and villages.
            </p>
            <Link href="/locations" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
              Explore Service Locations
            </Link>
          </div>
          <div className="rounded-2xl border border-line bg-paper/40 p-6">
            <Phone className="size-5 text-accent" aria-hidden="true" />
            <h3 className="mt-3 font-display text-xl text-ink">Ride Support</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Need help with trip questions, lost items, or booking by call? Reach our support portal or dial {BRAND.contactDisplay}.
            </p>
            <Link href="/support/customer" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
              Open Customer Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
