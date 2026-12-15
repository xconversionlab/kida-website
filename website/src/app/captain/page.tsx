"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { BRAND, whatsappUrl } from "@/lib/brand";
import { MAHARASHTRA_LOCATIONS } from "@/lib/locations";
import { saveCaptainApplication, type CaptainApplicationRecord } from "@/lib/storage";
import { VEHICLE_CATEGORIES, type VehicleCategoryId } from "@/lib/vehicles";
import { MediaFrame } from "@/components/MediaFrame";

export default function CaptainPage() {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [city, setCity] = useState(MAHARASHTRA_LOCATIONS[1].name);
  const [vehicleCategory, setVehicleCategory] = useState<VehicleCategoryId>("auto");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<CaptainApplicationRecord | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    const cleanMobile = mobile.replace(/\D/g, "").slice(-10);
    if (fullName.trim().length < 2) {
      setError("Enter your full name as shown on your driving licence.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      setError("Enter a valid 10-digit Indian mobile number starting with 6–9.");
      return;
    }
    if (licenseNumber.trim().length < 5) {
      setError("Enter your driving licence number or learner/commercial reference.");
      return;
    }
    if (!consentAccepted) {
      setError("Please confirm the pre-launch onboarding consent check.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/captain-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          mobile: cleanMobile,
          city,
          vehicleCategory,
          licenseNumber: licenseNumber.trim(),
          consentAccepted,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; record?: CaptainApplicationRecord };
      if (!res.ok || !data.ok || !data.record) {
        setError(data.error || "Unable to submit application. Please check your details.");
        return;
      }
      saveCaptainApplication(data.record);
      setSubmittedRecord(data.record);
      setFullName("");
      setMobile("");
      setLicenseNumber("");
      setConsentAccepted(false);
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="kida-rise mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs font-semibold text-accent">
            Maharashtra Captain Onboarding · Launching {BRAND.launchDate}
          </p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            Drive with KIDA CABS across Maharashtra.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            Register early as a Bike Taxi, Auto Rickshaw, Mini Cab, Sedan, or 7-Seater Captain. We verify documents transparently and keep you informed with a trackable application reference ID—never making unverified income claims.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs font-semibold text-primary">Required Readiness</p>
              <ul className="mt-2 space-y-1.5 text-sm text-muted">
                <li>Valid Indian driving licence</li>
                <li>Vehicle RC &amp; active insurance</li>
                <li>Commercial permit (as applicable)</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs font-semibold text-accent">Assisted Onboarding</p>
              <p className="mt-2 text-sm text-muted">
                Prefer Marathi or Hindi guidance? Call or message our Captain desk directly.
              </p>
              <a
                href={BRAND.contactTel}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink tabular hover:text-primary"
              >
                <Phone className="size-4 text-accent" aria-hidden="true" />
                {BRAND.contactDisplay}
              </a>
            </div>
          </div>
        </div>

        <MediaFrame
          src="/images/captain-portrait.jpg"
          alt="Professional Indian commercial driver standing beside a clean white sedan in Pune"
          className="aspect-[4/3] lg:h-full"
          priority
        />
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="font-display text-3xl text-ink">Captain Pre-Launch Registration</h2>
          <p className="mt-2 text-sm text-muted">
            Submit your initial details to receive an immediate reference ID trackable on our Application Status page.
          </p>

          {submittedRecord ? (
            <div className="mt-6 rounded-2xl border border-primary/30 bg-primary-soft p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="space-y-2 text-sm">
                  <p className="font-semibold text-ink">
                    Application Received · Reference{" "}
                    <span className="tabular font-bold text-primary">{submittedRecord.referenceId}</span>
                  </p>
                  <p className="text-muted">
                    Saved in this browser and validated by the Captain onboarding endpoint. Use this reference ID or your mobile number anytime to check your verification stage.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/application-status?ref=${encodeURIComponent(submittedRecord.referenceId)}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-semibold text-primary-ink"
                    >
                      Track Application Status
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex min-h-10 items-center rounded-xl border border-line bg-surface px-4 text-xs font-semibold text-ink"
                    >
                      Submit Another Vehicle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">Full name</span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Suresh More"
                    className="h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink outline-none focus:border-primary"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">10-digit mobile number</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="98XXXXXXXX"
                    className="h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink tabular outline-none focus:border-primary"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">Primary operating city / region</span>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink outline-none focus:border-primary"
                  >
                    {MAHARASHTRA_LOCATIONS.map((loc) => (
                      <option key={loc.id} value={loc.name}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">Vehicle category</span>
                  <select
                    value={vehicleCategory}
                    onChange={(e) => setVehicleCategory(e.target.value as VehicleCategoryId)}
                    className="h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink outline-none focus:border-primary"
                  >
                    {VEHICLE_CATEGORIES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name.en} (up to {v.seats} riders)
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-ink">Driving licence number</span>
                <input
                  type="text"
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value.toUpperCase())}
                  placeholder="e.g. MH12 20190012345"
                  className="h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink tabular outline-none focus:border-primary"
                />
              </label>

              <label className="flex items-start gap-3 rounded-xl border border-line bg-paper/60 p-3 text-xs leading-relaxed text-muted">
                <input
                  type="checkbox"
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="mt-0.5 size-4 accent-primary"
                />
                <span>
                  I understand this is an early Maharashtra Captain registration ahead of the January 1, 2027 launch, and document verification is required prior to account activation.
                </span>
              </label>

              {error ? (
                <p className="rounded-xl bg-danger-soft px-3 py-2 text-sm font-medium text-danger" role="alert">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-accent px-6 text-sm font-semibold text-accent-ink hover:bg-accent/90 disabled:opacity-50"
              >
                {submitting ? "Registering..." : "Submit Captain Application"}
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="font-display text-2xl text-ink">Already Applied?</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Check your verification stage anytime using your application reference ID or registered mobile number.
            </p>
            <Link
              href="/application-status"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-paper px-5 text-sm font-semibold text-ink hover:border-ink/30"
            >
              Open Application Status
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="font-display text-2xl text-ink">Captain Support &amp; WhatsApp</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Have questions about permits, commercial badges, or fleet onboarding? Speak with our Maharashtra Captain helpdesk.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={whatsappUrl("Hello KIDA CABS Captain Desk, I need onboarding help.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center rounded-xl bg-primary px-4 text-xs font-semibold text-primary-ink"
              >
                WhatsApp Captain Desk
              </a>
              <Link
                href="/support/captain"
                className="inline-flex min-h-10 items-center rounded-xl border border-line bg-paper px-4 text-xs font-semibold text-ink"
              >
                Captain Support Page
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
