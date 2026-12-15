import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Business Partnerships",
  description: "Partner with KIDA CABS — fleet operators, corporate employee commute, transit hubs, and Maharashtra enterprise alliances.",
};

export default function PartnershipsPage() {
  return (
    <div className="kida-rise mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-primary">Enterprise &amp; Fleet Alliances</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
          Business Partnerships
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Collaborate with {BRAND.name} ahead of our {BRAND.launchDate} Maharashtra launch across fleet supply, corporate travel desks, hospital &amp; campus mobility, and regional transit corridors.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-display text-2xl text-ink">Fleet &amp; Vehicle Operators</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Multi-vehicle owners operating compliant Mini, Sedan, 7-Seater, or Auto fleets across Maharashtra cities.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-display text-2xl text-ink">Corporate &amp; Campus Commute</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Structured employee, hospital, and educational institution ground transport solutions.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-display text-2xl text-ink">Transit &amp; Regional Hubs</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Last-mile feeder partnerships connecting railway stations, bus terminals, and industrial estates.
          </p>
        </div>
      </div>

      <div className="mt-12">
        <InquiryForm
          channel="partnership"
          heading="Initiate a Partnership Conversation"
          lead={`Submit your organization details or contact ${BRAND.partnersEmail} / ${BRAND.contactDisplay}.`}
          subjectOptions={[
            "Fleet Operator Partnership",
            "Corporate Employee Mobility",
            "Campus / Hospital / Transit Hub",
            "Payments or Technology Integration",
          ]}
          submitLabel="Submit Partnership Inquiry"
        />
      </div>
    </div>
  );
}
