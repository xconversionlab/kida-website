import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join KIDA CABS — engineering, Maharashtra field operations, safety, and multilingual support roles.",
};

const OPEN_TRACKS = [
  {
    team: "Engineering & Platform",
    location: "Pune / Hybrid Maharashtra",
    summary: "Full-stack TypeScript, mobile engineering, dispatch reliability, and mapping/landmark systems.",
  },
  {
    team: "Maharashtra Captain Operations",
    location: "Pune · Mumbai · Nagpur",
    summary: "Captain verification workflows, regional compliance, and town-and-village launch readiness.",
  },
  {
    team: "Multilingual Rider & Safety Desk",
    location: "Maharashtra",
    summary: "Marathi, Hindi, and English phone-assisted dispatch and safety escalation operations.",
  },
];

export default function CareersPage() {
  return (
    <div className="kida-rise mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-primary">Careers at {BRAND.name}</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
          Build reliable mobility for Maharashtra.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          As we prepare for our {BRAND.launchDate} rollout, we are assembling builders, operations specialists, and regional language leaders who care about practical urban and rural transport.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {OPEN_TRACKS.map((track) => (
          <div key={track.team} className="rounded-2xl border border-line bg-surface p-6">
            <p className="text-xs text-muted">{track.location}</p>
            <h2 className="mt-2 font-display text-2xl text-ink">{track.team}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{track.summary}</p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <InquiryForm
          channel="career"
          heading="Express Career Interest"
          lead={`Share your discipline and background, or write to ${BRAND.careersEmail}.`}
          subjectOptions={[
            "Engineering & Mobile",
            "Maharashtra Field Operations",
            "Safety & Trust",
            "Multilingual Support Desk",
            "Product & Design",
          ]}
          submitLabel="Send Career Inquiry"
        />
      </div>
    </div>
  );
}
