"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BRAND, whatsappUrl } from "@/lib/brand";
import { FAQ_ITEMS } from "@/lib/faq";
import { MAHARASHTRA_LOCATIONS } from "@/lib/locations";
import { VEHICLE_CATEGORIES } from "@/lib/vehicles";
import { AppDownloadSection } from "./AppDownloadSection";
import { VehicleIllustration } from "./BrandMark";
import { FaqAccordion } from "./FaqAccordion";
import { LocaleBar, useLocale } from "./LocaleProvider";
import { MediaFrame } from "./MediaFrame";

export function HomeClient() {
  const { locale, copy } = useLocale();
  const launchHubs = MAHARASHTRA_LOCATIONS.filter((loc) => loc.phaseStatus === "phase1");

  return (
    <div className="kida-rise">
      {/* 1. Editorial Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:pb-24">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-primary">
                {copy.hero.kicker}
              </p>
              <h1 className="mt-4 font-display text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
                {copy.hero.headline}
              </h1>
              <p className="mt-3 font-display text-xl text-muted sm:text-2xl">
                {copy.hero.subheadline}
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                {copy.hero.body}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/ride"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary/90 whitespace-nowrap"
                >
                  {copy.hero.rideCta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/captain"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/30 whitespace-nowrap"
                >
                  {copy.hero.captainCta}
                </Link>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-sm">
              <a
                href={whatsappUrl("Hello KIDA CABS, I would like WhatsApp ride booking assistance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-primary hover:underline whitespace-nowrap"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {copy.hero.whatsappCta}
              </a>
              <span className="text-line" aria-hidden="true">·</span>
              <a
                href={BRAND.contactTel}
                className="inline-flex items-center gap-2 font-semibold text-ink tabular hover:text-primary whitespace-nowrap"
              >
                <Phone className="size-4 text-accent" aria-hidden="true" />
                {copy.hero.callCta}
              </a>
              <span className="text-line" aria-hidden="true">·</span>
              <a
                href={BRAND.appPrototypeUrl}
                className="inline-flex items-center gap-1.5 font-medium text-muted hover:text-ink whitespace-nowrap"
              >
                {copy.hero.prototypeLink}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="group flex flex-col">
            <MediaFrame
              src="/images/hero-maharashtra.jpg"
              alt="Modern white hatchback cab and black-and-yellow auto-rickshaw on a sunlit Pune Maharashtra boulevard"
              className="aspect-[16/10] lg:aspect-auto lg:h-full"
              priority
            />
          </div>
        </div>

        {/* Connected Ecosystem Strip */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {copy.ecosystem.items.map((item) => (
            <div key={item.index} className="bg-surface p-6">
              <p className="text-xs font-semibold tabular text-primary">{item.index}</p>
              <h2 className="mt-2 font-display text-lg text-ink">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Vehicle Category Showcase */}
      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-primary">Supported Fleet Categories</p>
              <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
                Five road-ready choices for every Maharashtra trip
              </h2>
            </div>
            <Link
              href="/ride"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline whitespace-nowrap shrink-0"
            >
              Compare ride options
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VEHICLE_CATEGORIES.map((vehicle, index) => (
              <Link
                key={vehicle.id}
                href={vehicle.href}
                className={`group flex flex-col justify-between rounded-2xl border border-line bg-paper/45 p-6 transition-colors hover:border-primary/50 hover:bg-surface ${
                  index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  <MediaFrame
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    className="aspect-[16/10]"
                  />
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <VehicleIllustration
                      id={vehicle.id}
                      className="kida-vehicle-motion h-10 w-18 text-ink"
                    />
                    <span className="text-xs font-medium tabular text-muted">
                      Up to {vehicle.seats} {vehicle.seats === 1 ? "passenger" : "passengers"}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl text-ink">
                    {vehicle.name[locale]}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{vehicle.kicker[locale]}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {vehicle.summary[locale]}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Explore {vehicle.name.en}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How Kida Works */}
      <section className="border-t border-line py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">{copy.howItWorks.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{copy.howItWorks.subtitle}</p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.howItWorks.steps.map((step) => (
              <div key={step.num} className="rounded-2xl border border-line bg-surface p-6">
                <p className="font-display text-3xl tabular text-accent">{step.num}</p>
                <h3 className="mt-4 font-display text-xl text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Customer Benefits & Captain Opportunities */}
      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">{copy.benefits.title}</h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-paper/45 p-6 sm:p-8">
              <p className="text-xs font-semibold text-primary">Customer Mobility</p>
              <h3 className="mt-2 font-display text-2xl text-ink">{copy.benefits.customerHeading}</h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink">
                {copy.benefits.customerPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 border-b border-line/70 pb-3 last:border-b-0 last:pb-0">
                    <span className="mt-1 text-primary" aria-hidden="true">—</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/ride"
                  className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-ink hover:bg-primary/90"
                >
                  {copy.hero.rideCta}
                </Link>
                <a
                  href={whatsappUrl("Hello KIDA CABS, I want to learn about booking a ride.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-xl border border-line bg-surface px-5 text-sm font-semibold text-ink hover:border-ink/30"
                >
                  WhatsApp +91 7030700322
                </a>
              </div>
            </div>

            <div className="group rounded-2xl border border-line bg-paper/45 p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-[1.15fr_0.85fr] sm:items-start">
                <div>
                  <p className="text-xs font-semibold text-accent">Captain Ecosystem</p>
                  <h3 className="mt-2 font-display text-2xl text-ink">{copy.benefits.captainHeading}</h3>
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink">
                    {copy.benefits.captainPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 border-b border-line/70 pb-3 last:border-b-0 last:pb-0">
                        <span className="mt-1 text-accent" aria-hidden="true">—</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <MediaFrame
                  src="/images/captain-portrait.jpg"
                  alt="Professional commercial driver standing beside a clean white compact sedan in Pune"
                  className="aspect-[4/3]"
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/captain"
                  className="inline-flex min-h-11 items-center rounded-xl bg-accent px-5 text-sm font-semibold text-accent-ink hover:bg-accent/90"
                >
                  {copy.hero.captainCta}
                </Link>
                <Link
                  href="/application-status"
                  className="inline-flex min-h-11 items-center rounded-xl border border-line bg-surface px-5 text-sm font-semibold text-ink hover:border-ink/30"
                >
                  Check Application Status
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Customer & Captain App Download Experience */}
      <AppDownloadSection />

      {/* 6. Safety & Security Section */}
      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="group">
              <MediaFrame
                src="/images/safety-evening.jpg"
                alt="Clean white passenger cab waiting outside a well-lit Mumbai metro station at dusk"
                className="aspect-[4/3]"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
                <ShieldCheck className="size-4" aria-hidden="true" />
                <span>Safety &amp; Accountability</span>
              </div>
              <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
                {copy.safety.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{copy.safety.lead}</p>
              <div className="mt-6 space-y-4">
                {copy.safety.pillars.map((pillar) => (
                  <div key={pillar.title} className="border-t border-line pt-4">
                    <h3 className="font-semibold text-ink">{pillar.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{pillar.body}</p>
                  </div>
                ))}
              </div>
              <div className="mt-7">
                <Link
                  href="/safety"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-paper px-5 text-sm font-semibold text-ink hover:border-ink/30"
                >
                  {copy.safety.cta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Local Language Accessibility & Maharashtra Locations */}
      <section className="border-t border-line py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
                <Globe2 className="size-4" aria-hidden="true" />
                <span>English · मराठी · हिन्दी</span>
              </div>
              <h2 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
                {copy.languagesSection.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {copy.languagesSection.body}
              </p>
              <div className="mt-6 border-t border-line pt-5">
                <p className="mb-2 text-xs font-medium text-muted">Switch website language now</p>
                <LocaleBar />
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold text-accent">Maharashtra Rollout · Jan 26, 2027</p>
                <Link href="/locations" className="text-xs font-semibold text-primary hover:underline">
                  All locations
                </Link>
              </div>
              <h2 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
                Metros, towns, and landmark-ready villages
              </h2>
              <div className="mt-5 divide-y divide-line">
                {launchHubs.map((hub) => (
                  <div key={hub.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-semibold text-ink">{hub.name}</p>
                      <span className="text-xs text-muted capitalize">{hub.tier}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{hub.note[locale]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ & Launch / Support Band */}
      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <h2 className="font-display text-3xl text-ink sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Transparent answers on our January 26, 2027 Maharashtra launch, supported vehicles, WhatsApp &amp; phone booking, and Captain onboarding.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/faq"
                  className="inline-flex min-h-11 items-center rounded-xl border border-line bg-paper px-5 text-sm font-semibold text-ink hover:border-ink/30"
                >
                  View all FAQs
                </Link>
                <Link
                  href="/support/customer"
                  className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-ink hover:bg-primary/90"
                >
                  Customer Support
                </Link>
              </div>
            </div>
            <FaqAccordion items={FAQ_ITEMS.slice(0, 5)} />
          </div>

          {/* Launch & Support Callout */}
          <div className="mt-14 rounded-2xl border border-line bg-primary px-6 py-10 text-primary-ink sm:px-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-xs font-semibold text-primary-ink/80">
                  Target Launch: {BRAND.launchDate} · {BRAND.market}
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl">
                  {copy.launchBanner.title}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-ink/90">
                  {copy.launchBanner.body}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                <Link
                  href="/captain"
                  className="inline-flex min-h-12 items-center rounded-xl bg-surface px-5 text-sm font-semibold text-ink hover:bg-paper whitespace-nowrap"
                >
                  {copy.launchBanner.ctaPrimary}
                </Link>
                <Link
                  href="/partnerships"
                  className="inline-flex min-h-12 items-center rounded-xl border border-primary-ink/30 px-5 text-sm font-semibold text-primary-ink hover:bg-primary-ink/10 whitespace-nowrap"
                >
                  {copy.launchBanner.ctaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
