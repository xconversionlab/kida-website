import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { BRAND } from "@/lib/brand";
import type { LegalDocument } from "@/lib/legal";

export function LegalPageView({ doc }: { doc: LegalDocument }) {
  return (
    <div className="kida-rise mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div
        role="note"
        aria-label="Internal legal approval notice"
        data-internal-legal-review="pending-approval"
        className="mb-8 flex items-start gap-3 rounded-2xl border border-accent/40 bg-accent-soft p-4 text-sm text-ink"
      >
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
        <div>
          <p className="font-semibold text-ink">Pre-Launch Legal Draft · Internal Review Required</p>
          <p className="mt-1 text-muted">{doc.internalStatus}</p>
        </div>
      </div>

      <h1 className="font-display text-4xl text-ink sm:text-5xl">{doc.title}</h1>
      <p className="mt-3 text-base leading-relaxed text-muted">{doc.subtitle}</p>
      <p className="mt-2 text-xs text-muted">
        Brand: {BRAND.name} · Domain: kidacabs.com · Target Market: {BRAND.market} · Target Launch: {BRAND.launchDate}
      </p>

      <div className="mt-10 space-y-8 border-t border-line pt-8">
        {doc.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl text-ink">{section.heading}</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-4 border-t border-line pt-6 text-sm">
        <Link href="/legal/privacy-policy" className="text-muted hover:text-ink">Privacy Policy</Link>
        <Link href="/legal/terms-and-conditions" className="text-muted hover:text-ink">Terms &amp; Conditions</Link>
        <Link href="/legal/cancellation-refund" className="text-muted hover:text-ink">Cancellation &amp; Refund</Link>
        <Link href="/legal/account-data-deletion" className="text-muted hover:text-ink">Account &amp; Data Deletion</Link>
      </div>
    </div>
  );
}
