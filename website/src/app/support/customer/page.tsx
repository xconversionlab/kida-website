import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { BRAND, whatsappUrl } from "@/lib/brand";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Customer Support",
  description: "KIDA CABS Customer Support — ride questions, WhatsApp assistance, and call-desk help on +91 9588618904.",
};

export default function CustomerSupportPage() {
  return (
    <div className="kida-rise mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-primary">Rider Helpdesk · {BRAND.market}</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Customer Support</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Questions about upcoming rides, booking by phone or WhatsApp, lost-item procedures, or account data? Reach our support channels below.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-display text-2xl text-ink">Direct Helpline</h2>
            <p className="mt-2 text-sm text-muted">
              Call customer support in English, Marathi, or Hindi, or use the separate WhatsApp chatbot.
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
                href={whatsappUrl("Hello KIDA CABS Customer Support, I need help.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-ink"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp Chatbot
              </a>
            </div>
            <p className="mt-4 text-xs text-muted">Email: {BRAND.supportEmail}</p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 text-sm">
            <h3 className="font-semibold text-ink">Helpful Resources</h3>
            <ul className="mt-3 space-y-2 text-muted">
              <li><Link href="/safety" className="hover:text-primary">Safety &amp; Verification Standards</Link></li>
              <li><Link href="/faq" className="hover:text-primary">Frequently Asked Questions</Link></li>
              <li><Link href="/legal/cancellation-refund" className="hover:text-primary">Cancellation &amp; Refund Policy (Draft)</Link></li>
              <li><Link href="/legal/account-data-deletion" className="hover:text-primary">Account &amp; Data Deletion</Link></li>
            </ul>
          </div>
        </div>

        <InquiryForm
          channel="customer_support"
          heading="Send a Customer Support Inquiry"
          lead="Logged locally and validated via our inquiry endpoint with an instant reference ID."
          subjectOptions={[
            "Pre-launch ride inquiry",
            "WhatsApp & phone booking help",
            "Safety or grievance question",
            "Account or privacy request",
            "Lost item workflow inquiry",
          ]}
          submitLabel="Create Support Ticket"
        />
      </div>
    </div>
  );
}
