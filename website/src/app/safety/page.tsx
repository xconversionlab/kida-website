import type { Metadata } from "next";
import Link from "next/link";
import { Lock, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { MediaFrame } from "@/components/MediaFrame";
import { WomenRideCommitment } from "@/components/KidaCommitments";
import { KidaOperatingModel } from "@/components/KidaOperatingModel";

export const metadata: Metadata = {
  title: "Safety",
  description: "KIDA CABS safety standards: driver verification, explicit location consent, trip sharing, and data security.",
};

export default function SafetyPage() {
  return (
    <div className="kida-rise mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs font-semibold text-primary">Safety Architecture · Pre-Launch Standard</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            Safety built into every pickup, call, and ride.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            KIDA CABS treats rider and Captain safety as operational engineering—not marketing copy. Ahead of our January 26, 2027 Maharashtra launch, every workflow enforces clear verification, explicit location consent, and transparent reporting.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/support/customer"
              className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-ink hover:bg-primary/90"
            >
              Safety &amp; Incident Support
            </Link>
            <a
              href={BRAND.contactTel}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface px-5 text-sm font-semibold text-ink tabular"
            >
              <Phone className="size-4 text-accent" aria-hidden="true" />
              {BRAND.contactDisplay}
            </a>
          </div>
        </div>
        <MediaFrame
          src="/images/safety-evening.jpg"
          alt="Clean white passenger cab waiting outside a well-lit Mumbai metro station"
          className="aspect-[4/3] lg:h-full"
          priority
        />
      </div>

      <WomenRideCommitment />
      <KidaOperatingModel complianceOnly />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <UserCheck className="size-5 text-primary" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl text-ink">Captain Verification</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Driving licences, vehicle registration certificates, insurance policies, and commercial transport permits are checked before any Captain profile becomes active.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6">
          <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl text-ink">Pre-Boarding Confirmation</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Riders receive the Captain&apos;s name, vehicle colour, and registration number before pickup, along with a trip-sharing preview for trusted family contacts.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6">
          <Lock className="size-5 text-primary" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl text-ink">Security &amp; Payment Hygiene</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            HTTPS transport, tokenized digital payments via licensed gateways, and zero storage of card CVV or UPI PINs. Never share OTPs or PINs with anyone.
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <h2 className="font-display text-2xl text-ink">Transparent Pre-Launch SOS Readiness Note</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
          The intended production SOS workflow includes emergency contact notification, live trip sharing, and escalation to a staffed safety desk. Live dispatch integration with emergency response partners will be activated only after partner agreements and operational drills are verified prior to January 26, 2027.
        </p>
      </div>
    </div>
  );
}
