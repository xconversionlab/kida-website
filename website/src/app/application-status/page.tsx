"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, Search } from "lucide-react";
import {
  findCaptainApplication,
  listCaptainApplications,
  SAMPLE_APPLICATIONS,
  type CaptainApplicationRecord,
} from "@/lib/storage";
import { VEHICLE_CATEGORIES } from "@/lib/vehicles";

const STAGES: { key: CaptainApplicationRecord["status"]; label: string; detail: string }[] = [
  {
    key: "submitted",
    label: "01. Application Received",
    detail: "Initial profile and vehicle category queued for regional verification.",
  },
  {
    key: "document_review",
    label: "02. Document Verification",
    detail: "Driving licence, RC, commercial permit, and insurance under desk review.",
  },
  {
    key: "ready_for_orientation",
    label: "03. Ready for Launch Orientation",
    detail: "Verified for Maharashtra onboarding ahead of January 26, 2027.",
  },
];

function StatusLookupInner() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") ?? "";
  const [query, setQuery] = useState(initialRef);
  const [result, setResult] = useState<CaptainApplicationRecord | null>(null);
  const [searched, setSearched] = useState(false);
  const [recentApps, setRecentApps] = useState<CaptainApplicationRecord[]>([]);

  useEffect(() => {
    setRecentApps(listCaptainApplications());
    if (initialRef) {
      const hit = findCaptainApplication(initialRef);
      setResult(hit);
      setSearched(true);
    }
  }, [initialRef]);

  async function lookup(value: string) {
    const clean = value.trim();
    setQuery(value);
    setSearched(true);
    const localHit = findCaptainApplication(clean);
    if (localHit) {
      setResult(localHit);
      return;
    }
    try {
      const res = await fetch(
        `/api/application-status?ref=${encodeURIComponent(clean)}&mobile=${encodeURIComponent(clean)}`,
      );
      const data = (await res.json()) as { record?: CaptainApplicationRecord | null };
      setResult(data.record ?? null);
    } catch {
      setResult(null);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void lookup(query);
  }

  const stageIndex = result ? STAGES.findIndex((s) => s.key === result.status) : -1;
  const vehicleName =
    VEHICLE_CATEGORIES.find((v) => v.id === result?.vehicleCategory)?.name.en ?? result?.vehicleCategory;

  return (
    <div className="kida-rise mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-xs font-semibold text-primary">Captain Onboarding Tracker</p>
      <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Application Status</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        Enter your Captain application reference ID (for example, <span className="tabular font-medium text-ink">KIDA-MH-2027-0104</span>) or 10-digit mobile number to view your onboarding progress.
      </p>

      <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Reference ID (KIDA-MH-2027-XXXX) or 10-digit mobile"
          aria-label="Reference ID or mobile number"
          className="h-12 flex-1 rounded-xl border border-line bg-surface px-4 text-sm text-ink tabular outline-none focus:border-primary"
        />
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-ink hover:bg-primary/90 whitespace-nowrap"
        >
          <Search className="size-4" aria-hidden="true" />
          Check Status
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
        <span>Try sample references:</span>
        {SAMPLE_APPLICATIONS.map((sample) => (
          <button
            key={sample.referenceId}
            type="button"
            onClick={() => void lookup(sample.referenceId)}
            className="rounded-lg border border-line bg-surface px-2.5 py-1 font-medium text-ink tabular hover:border-primary"
          >
            {sample.referenceId}
          </button>
        ))}
      </div>

      {searched ? (
        result ? (
          <div className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="text-xs font-semibold tabular text-primary">{result.referenceId}</p>
                <h2 className="mt-1 font-display text-3xl text-ink">{result.fullName}</h2>
                <p className="mt-1 text-sm text-muted">
                  {result.city} · {vehicleName} · Licence{" "}
                  <span className="tabular">{result.licenseNumber}</span>
                </p>
              </div>
              <span className="text-xs font-semibold text-primary">
                {STAGES[stageIndex]?.label ?? result.status}
              </span>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {STAGES.map((stage, idx) => {
                const done = idx <= stageIndex;
                return (
                  <div
                    key={stage.key}
                    className={`rounded-xl border p-4 ${
                      done ? "border-primary/40 bg-primary-soft/50" : "border-line bg-paper/40"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                      {done ? (
                        <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                      ) : (
                        <Clock className="size-4 text-muted" aria-hidden="true" />
                      )}
                      <span>{stage.label}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{stage.detail}</p>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-sm text-muted">{result.notes}</p>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-line bg-surface p-6 text-sm text-muted">
            No matching application found for <span className="font-semibold text-ink">{query}</span>. Check your reference ID, or{" "}
            <Link href="/captain" className="font-semibold text-primary hover:underline">
              submit a new Captain registration
            </Link>
            .
          </div>
        )
      ) : null}

      {recentApps.length > 0 ? (
        <div className="mt-12 border-t border-line pt-8">
          <h2 className="font-display text-2xl text-ink">Available Records on This Device</h2>
          <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface">
            {recentApps.slice(0, 6).map((item) => (
              <div
                key={item.referenceId}
                className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 text-sm"
              >
                <div>
                  <p className="font-semibold text-ink">
                    {item.fullName} · <span className="tabular text-primary">{item.referenceId}</span>
                  </p>
                  <p className="text-xs text-muted">
                    {item.city} · {item.vehicleCategory.toUpperCase()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void lookup(item.referenceId)}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Inspect status
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function ApplicationStatusPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-16 text-sm text-muted">Loading application tracker...</div>}>
      <StatusLookupInner />
    </Suspense>
  );
}
