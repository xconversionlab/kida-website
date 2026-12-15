"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Smartphone } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { useLocale } from "./LocaleProvider";
import { saveInquiry } from "@/lib/storage";

export function AppDownloadSection() {
  const { copy } = useLocale();
  const [contact, setContact] = useState("");
  const [role, setRole] = useState<"customer" | "captain">("customer");
  const [notified, setNotified] = useState(false);
  const [error, setError] = useState("");

  async function handleNotify(e: FormEvent) {
    e.preventDefault();
    setError("");
    const clean = contact.trim();
    const digits = clean.replace(/\D/g, "");
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
    if (!emailOk && digits.length < 10) {
      setError("Enter a 10-digit mobile number or valid email address.");
      return;
    }

    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel: "launch_notify",
          name: role === "captain" ? "Captain Launch Waitlist" : "Customer Launch Waitlist",
          contact: clean,
          subject: `App launch alert (${role})`,
          message: `Requested launch-day notification for ${role} app ahead of January 26, 2027.`,
        }),
      });
    } catch {
      // local fallback handled below
    }

    saveInquiry({
      ticketId: `KIDA-APP-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      channel: "launch_notify",
      name: role === "captain" ? "Captain Launch Waitlist" : "Customer Launch Waitlist",
      contact: clean,
      subject: `App launch alert (${role})`,
      message: `Requested launch-day notification for ${role} app.`,
      submittedAt: new Date().toISOString(),
    });
    setNotified(true);
    setContact("");
  }

  return (
    <section id="apps" className="border-t border-line bg-paper-deep/60 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-primary">
            {copy.apps.prelaunchNote}
          </p>
          <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            {copy.apps.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {copy.apps.sectionLead}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Smartphone className="size-5" aria-hidden="true" />
                </span>
                <span className="text-xs text-muted">Android · iOS · Web Prototype</span>
              </div>
              <h3 className="mt-5 font-display text-2xl text-ink">{copy.apps.customerTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy.apps.customerDesc}</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
              <a
                href={BRAND.appPrototypeUrl}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary/90 whitespace-nowrap"
              >
                {copy.apps.openPrototype}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <Link
                href="/ride"
                className="inline-flex min-h-11 items-center rounded-xl border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink hover:border-ink/30 whitespace-nowrap"
              >
                Explore Rider Portal
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Smartphone className="size-5" aria-hidden="true" />
                </span>
                <span className="text-xs text-muted">Android · Captain Onboarding</span>
              </div>
              <h3 className="mt-5 font-display text-2xl text-ink">{copy.apps.captainTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy.apps.captainDesc}</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
              <Link
                href="/captain"
                className="inline-flex min-h-11 items-center rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent/90 whitespace-nowrap"
              >
                {copy.apps.registerCaptain}
              </Link>
              <Link
                href="/application-status"
                className="inline-flex min-h-11 items-center rounded-xl border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink hover:border-ink/30 whitespace-nowrap"
              >
                Check Application Status
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
          {notified ? (
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle2 className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-ink">
                Launch notification registered for <span className="font-semibold">{role === "captain" ? "Kida Captain App" : "Kida Customer App"}</span> ahead of January 26, 2027.
              </p>
            </div>
          ) : (
            <form onSubmit={handleNotify} className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-1 rounded-xl bg-paper p-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setRole("customer")}
                  className={`min-h-9 rounded-lg px-3 text-xs font-semibold transition-colors ${
                    role === "customer" ? "bg-surface text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  Customer App
                </button>
                <button
                  type="button"
                  onClick={() => setRole("captain")}
                  className={`min-h-9 rounded-lg px-3 text-xs font-semibold transition-colors ${
                    role === "captain" ? "bg-surface text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  Captain App
                </button>
              </div>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Mobile number or email for January 26, 2027 store release link"
                aria-label="Mobile number or email for launch notification"
                className="h-11 flex-1 rounded-xl border border-line bg-paper px-3 text-sm text-ink outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-ink px-5 text-sm font-semibold text-surface hover:bg-ink/90 whitespace-nowrap shrink-0"
              >
                {copy.apps.notifyAction}
              </button>
            </form>
          )}
          {error ? <p className="mt-2 text-xs font-medium text-danger">{error}</p> : null}
        </div>
      </div>
    </section>
  );
}
