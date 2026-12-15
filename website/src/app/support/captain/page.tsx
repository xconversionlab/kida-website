import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { BRAND, whatsappUrl } from "@/lib/brand";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Captain Support",
  description: "KIDA CABS Captain Support — onboarding documents, vehicle verification, and application status assistance.",
};

export default function CaptainSupportPage() {
  return (
    <div className="kida-rise mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-accent">Captain Desk · {BRAND.market}</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Captain Support</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Guidance for Bike Taxi, Auto Rickshaw, Mini Cab, Sedan, and 7-Seater owners and drivers preparing for our {BRAND.launchDate} Maharashtra launch.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-display text-2xl text-ink">Captain Helpdesk</h2>
            <p className="mt-2 text-sm text-muted">
              Assistance with document checks, Maharashtra permits, and application references.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={BRAND.contactTel}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-ink tabular"
              >
                <Phone className="size-4" aria-hidden="true" />
                {BRAND.contactDisplay}
              </a>
              <a
                href={whatsappUrl("Hello KIDA CABS Captain Support, I need onboarding help.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-ink"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp Captain Desk
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 text-sm">
            <h3 className="font-semibold text-ink">Onboarding Actions</h3>
            <ul className="mt-3 space-y-2 text-muted">
              <li><Link href="/captain" className="hover:text-primary">Submit Captain Application</Link></li>
              <li><Link href="/application-status" className="hover:text-primary">Check Application Status</Link></li>
              <li><Link href="/partnerships" className="hover:text-primary">Fleet Operator Partnerships</Link></li>
            </ul>
          </div>
        </div>

        <InquiryForm
          channel="captain_support"
          heading="Submit a Captain Support Ticket"
          lead="Share your application reference ID or city for onboarding assistance."
          subjectOptions={[
            "Application status inquiry",
            "Document & licence verification",
            "Vehicle category eligibility",
            "Fleet onboarding query",
          ]}
          submitLabel="Submit Captain Ticket"
        />
      </div>
    </div>
  );
}
