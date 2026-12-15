"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BRAND, whatsappUrl } from "@/lib/brand";
import { BrandLockup } from "./BrandMark";
import { LocaleBar, useLocale } from "./LocaleProvider";

export function SiteHeader() {
  const { copy } = useLocale();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(()=>{setMenuOpen(false);},[pathname]);
  useEffect(()=>{if(!menuOpen)return;const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setMenuOpen(false);};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);},[menuOpen]);
  const navItems = [
    { href: "/ride", label: copy.nav.ride },
    { href: "/captain", label: copy.nav.captain },
    { href: "/vehicles/auto-rickshaw", label: copy.nav.vehicles },
    { href: "/safety", label: copy.nav.safety },
    { href: "/support/customer", label: copy.nav.support },
  ];

  const drawerLinks = [
    { href: "/", label: "Home" },
    { href: "/ride", label: "Ride with Kida" },
    { href: "/captain", label: "Become a Captain" },
    { href: "/vehicles/auto-rickshaw", label: "Auto Rickshaw" },
    { href: "/vehicles/mini-cabs", label: "Mini Cabs" },
    { href: "/vehicles/sedan-cabs", label: "Sedan Cabs" },
    { href: "/vehicles/seven-seater", label: "7-Seater Vehicles" },
    { href: "/safety", label: "Safety" },
    { href: "/locations", label: "Service Locations" },
    { href: "/application-status", label: "Application Status" },
    { href: "/about", label: "About Kida" },
    { href: "/support/customer", label: "Customer Support" },
    { href: "/support/captain", label: "Captain Support" },
    { href: "/partnerships", label: "Business Partnerships" },
    { href: "/careers", label: "Careers" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <header className="kida-site-header sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Zone 1: Official Kida Brand Lockup */}
        <Link
          href="/"
          aria-label="KIDA CABS Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <BrandLockup variant="header" />
        </Link>

        {/* Zone 2: Concise single-line text links */}
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname===item.href?"page":undefined}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-muted transition-colors hover:text-ink hover:underline hover:decoration-primary hover:underline-offset-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl("Hello KIDA CABS, I would like assistance with booking or information.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-10 items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-ink whitespace-nowrap shrink-0 transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {copy.nav.primaryCta}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-paper text-ink xl:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Sub-strip for Language & Launch Announcement */}
      <div className="border-t border-line/70 bg-paper/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6">
          <p className="truncate text-xs text-muted">{copy.launchBadge}</p>
          <LocaleBar />
        </div>
      </div>

      {menuOpen ? (
        <div className="max-h-[75dvh] overflow-y-auto border-t border-line bg-surface px-4 py-5 md:hidden">
          <div className="mb-4 flex flex-wrap gap-2">
            <a
              href={whatsappUrl("Hello KIDA CABS, I need ride assistance.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-ink whitespace-nowrap"
            >
              {copy.nav.primaryCta}
            </a>
            <a
              href={BRAND.contactTel}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-line bg-paper px-4 text-sm font-semibold text-ink whitespace-nowrap tabular"
            >
              {BRAND.contactDisplay}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-line pt-4">
            {drawerLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-10 items-center text-sm font-medium text-ink hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
