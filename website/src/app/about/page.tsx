import type { Metadata } from "next";
import Link from "next/link";
import { BrandLockup } from "@/components/BrandMark";
import { BRAND } from "@/lib/brand";
import { MediaFrame } from "@/components/MediaFrame";

export const metadata: Metadata = {
  title: "About Kida",
  description: "About KIDA CABS — building Maharashtra's connected mobility ecosystem for metros, towns, and villages.",
};

export default function AboutPage() {
  return (
    <div className="kida-rise mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs font-semibold text-primary">About {BRAND.name}</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            Connecting people, places and possibilities across Maharashtra.
          </h1>
          <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
            <BrandLockup variant="showcase" />
          </div>
          <p className="mt-5 text-base leading-relaxed text-muted">
            KIDA CABS ({BRAND.shortName} {BRAND.legalName}) was conceived around a practical reality: mobility across India cannot assume every commuter owns the latest smartphone, speaks only English, or lives beside a numbered street address.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Ahead of our commercial launch on {BRAND.launchDate}, we are uniting Customer Apps, Captain onboarding, WhatsApp assistance, and voice-desk dispatch into one disciplined platform tailored for Maharashtra&apos;s metros, towns, and villages.
          </p>
        </div>
        <MediaFrame
          src="/images/highway-sedan-xl.jpg"
          alt="7-seater MPV and compact sedan traveling on a Maharashtra Sahyadri highway"
          className="aspect-[16/10] lg:h-full"
          priority
        />
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <p className="text-xs font-semibold text-primary">01. Inclusive Access</p>
          <h2 className="mt-2 font-display text-2xl text-ink">App, WhatsApp &amp; Voice</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Equal booking dignity whether you tap an app in Mumbai or call {BRAND.contactDisplay} from a rural bus stand in Marathi or Hindi.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <p className="text-xs font-semibold text-primary">02. Five Verified Categories</p>
          <h2 className="mt-2 font-display text-2xl text-ink">Right-Sized Fleet</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Bike Taxis, Auto Rickshaws, Mini Cabs, Sedans, and 7-Seaters matched cleanly to local roads and family or solo journeys.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <p className="text-xs font-semibold text-primary">03. Operational Honesty</p>
          <h2 className="mt-2 font-display text-2xl text-ink">Built for Trust</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            No hidden tracking, no unverified income promises, and clear pre-launch milestones toward {BRAND.launchDate}.
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
        <Link href="/ride" className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-ink">
          Ride with Kida
        </Link>
        <Link href="/captain" className="inline-flex min-h-11 items-center rounded-xl border border-line bg-surface px-5 text-sm font-semibold text-ink">
          Become a Captain
        </Link>
        <Link href="/careers" className="inline-flex min-h-11 items-center rounded-xl border border-line bg-paper px-5 text-sm font-semibold text-ink">
          Explore Careers
        </Link>
      </div>
    </div>
  );
}
