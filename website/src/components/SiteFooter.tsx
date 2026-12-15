"use client";

import Link from "next/link";
import { BRAND, whatsappUrl } from "@/lib/brand";
import { BrandLockup } from "./BrandMark";
import { LocaleBar, useLocale } from "./LocaleProvider";

export function SiteFooter() {
  const { copy } = useLocale();

  return (
    <footer className="kida-site-footer border-t border-line bg-surface text-ink">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 border-b border-line pb-12 lg:grid-cols-[1.3fr_repeat(4,minmax(0,1fr))]">
          <div className="space-y-4">
            <Link href="/" aria-label="KIDA CABS Home" className="inline-block">
              <BrandLockup variant="footer" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              {copy.footer.tagline}
            </p>
            <div className="space-y-1 text-sm text-ink">
              <p>
                <span className="text-muted">Support &amp; Operations: </span>
                <a href={BRAND.contactTel} className="font-semibold tabular hover:text-primary">
                  {BRAND.contactDisplay}
                </a>
              </p>
              <p>
                <span className="text-muted">WhatsApp Chatbot: </span>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-semibold tabular hover:text-primary">{BRAND.whatsappDisplay}</a>
              </p>
              <p>
                <span className="text-muted">Official domain: </span>
                <a href={BRAND.domain} className="font-medium hover:text-primary">
                  kidacabs.com
                </a>
              </p>
              <p className="text-xs text-muted">
                Initial target market: {BRAND.market} · Launch: {BRAND.launchDate}
              </p>
            </div>
            <LocaleBar className="pt-1" />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-ink">{copy.footer.colMobility}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><Link href="/ride" className="hover:text-ink">Ride with Kida</Link></li>
              <li><Link href="/vehicles/auto-rickshaw" className="hover:text-ink">Auto Rickshaw</Link></li>
              <li><Link href="/vehicles/mini-cabs" className="hover:text-ink">Mini Cabs</Link></li>
              <li><Link href="/vehicles/sedan-cabs" className="hover:text-ink">Sedan Cabs</Link></li>
              <li><Link href="/vehicles/seven-seater" className="hover:text-ink">7-Seater Vehicles</Link></li>
              <li><Link href="/locations" className="hover:text-ink">Service Locations</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-ink">{copy.footer.colEcosystem}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><Link href="/captain" className="hover:text-ink">Become a Captain</Link></li>
              <li><Link href="/application-status" className="hover:text-ink">Application Status</Link></li>
              <li><Link href="/support/captain" className="hover:text-ink">Captain Support</Link></li>
              <li><Link href="/partnerships" className="hover:text-ink">Business Partnerships</Link></li>
              <li><Link href="/careers" className="hover:text-ink">Careers</Link></li>
              <li>
                <a href={BRAND.appPrototypeUrl} className="font-medium text-primary hover:underline">
                  Kida customer portal
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-ink">{copy.footer.colCompany}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><Link href="/about" className="hover:text-ink">About Kida</Link></li>
              <li><Link href="/safety" className="hover:text-ink">Safety</Link></li>
              <li><Link href="/support/customer" className="hover:text-ink">Customer Support</Link></li>
              <li><Link href="/faq" className="hover:text-ink">Frequently Asked Questions</Link></li>
              <li><Link href="/contact" className="hover:text-ink">Contact Us</Link></li>
              <li>
                <a
                  href={whatsappUrl("Hello KIDA CABS")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink"
                >
                  WhatsApp Chatbot
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-ink">{copy.footer.colLegal}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><Link href="/legal/privacy-policy" className="hover:text-ink">Privacy Policy</Link></li>
              <li><Link href="/legal/terms-and-conditions" className="hover:text-ink">Terms and Conditions</Link></li>
              <li><Link href="/legal/cancellation-refund" className="hover:text-ink">Cancellation &amp; Refund Policy</Link></li>
              <li><Link href="/legal/account-data-deletion" className="hover:text-ink">Account &amp; Data Deletion</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.footer.rights}</p>
          <p className="max-w-xl">{copy.footer.legalNotice}</p>
        </div>
        <p className="pt-8 pb-[1cm] text-center text-xs text-muted">Powered by <a href="https://xconversionlab.com" className="hover:underline">XConversionLab</a></p>
      </div>
    </footer>
  );
}
