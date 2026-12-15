import type { Metadata } from "next";
import { Globe2, Mail, MessageCircle, Phone } from "lucide-react";
import { BRAND, whatsappUrl } from "@/lib/brand";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact KIDA CABS — customer support and operations +91 9588618904; WhatsApp chatbot +91 7030700322.",
};

export default function ContactPage() {
  return (
    <div className="kida-rise mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-primary">Official Channels · {BRAND.market}</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Contact Us</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Reach KIDA CABS for rider assistance, Captain onboarding questions, partnerships, or media inquiries ahead of our {BRAND.launchDate} commercial launch.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-surface p-6 space-y-5">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold text-primary">
                <Phone className="size-4" aria-hidden="true" />
                Customer Support &amp; Operations
              </p>
              <a href={BRAND.contactTel} className="mt-1 block font-display text-2xl text-ink tabular hover:text-primary">
                {BRAND.contactDisplay}
              </a>
            </div>

            <div className="border-t border-line pt-4">
              <p className="flex items-center gap-2 text-xs font-semibold text-primary">
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp Chatbot (WhatsApp only)
              </p>
              <a
                href={whatsappUrl("Hello KIDA CABS")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block font-semibold text-ink tabular hover:text-primary"
              >
                {BRAND.whatsappDisplay}
              </a>
            </div>

            <div className="border-t border-line pt-4">
              <p className="flex items-center gap-2 text-xs font-semibold text-primary">
                <Globe2 className="size-4" aria-hidden="true" />
                Official Domain
              </p>
              <p className="mt-1 font-medium text-ink">https://kidacabs.com</p>
            </div>

            <div className="border-t border-line pt-4 text-sm text-muted">
              <p className="flex items-center gap-2 font-semibold text-ink">
                <Mail className="size-4 text-primary" aria-hidden="true" />
                Department Desks
              </p>
              <p className="mt-2">Support: {BRAND.supportEmail}</p>
              <p>Partnerships: {BRAND.partnersEmail}</p>
              <p>Careers: {BRAND.careersEmail}</p>
              <p>Grievance: {BRAND.grievanceEmail}</p>
            </div>
          </div>
        </div>

        <InquiryForm
          channel="contact"
          heading="Send a Message"
          lead="Submit your inquiry and receive an immediate ticket reference."
          subjectOptions={[
            "General corporate inquiry",
            "Rider & WhatsApp booking question",
            "Captain registration help",
            "Media or civic outreach",
          ]}
          submitLabel="Send Message"
        />
      </div>
    </div>
  );
}
