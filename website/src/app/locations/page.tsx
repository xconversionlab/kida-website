"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { MAHARASHTRA_LOCATIONS, type SettlementTier } from "@/lib/locations";
import { VEHICLE_CATEGORIES, type VehicleCategoryId } from "@/lib/vehicles";
import { useLocale } from "@/components/LocaleProvider";

export default function LocationsPage() {
  const { locale } = useLocale();
  const [tier, setTier] = useState<"all" | SettlementTier>("all");
  const [vehicleFilter, setVehicleFilter] = useState<"all" | VehicleCategoryId>("all");

  const filtered = useMemo(() => {
    return MAHARASHTRA_LOCATIONS.filter((loc) => {
      if (tier !== "all" && loc.tier !== tier) return false;
      if (vehicleFilter !== "all" && !loc.supportedVehicles.includes(vehicleFilter)) return false;
      return true;
    });
  }, [tier, vehicleFilter]);

  return (
    <div className="kida-rise mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-primary">
          Service Coverage · {BRAND.market} · Launch {BRAND.launchDate}
        </p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
          Maharashtra Cities, Towns &amp; Landmark Villages
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Kida Cabs is built from day one for both metropolitan avenues and unmapped town or village roads—combining digital map pins with bus-stand, temple, school, and hospital landmarks.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4 border-y border-line py-4">
        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-surface p-1 border border-line">
          {(["all", "metro", "city", "town", "village"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTier(item)}
              className={`min-h-9 rounded-lg px-3 text-xs font-semibold capitalize transition-colors ${
                tier === item ? "bg-primary text-primary-ink" : "text-muted hover:text-ink"
              }`}
            >
              {item === "all" ? "All tiers" : item}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-muted">
          <span>Vehicle:</span>
          <select
            value={vehicleFilter}
            onChange={(e) => setVehicleFilter(e.target.value as "all" | VehicleCategoryId)}
            className="h-9 rounded-xl border border-line bg-surface px-3 text-xs font-medium text-ink outline-none focus:border-primary"
          >
            <option value="all">All 5 categories</option>
            {VEHICLE_CATEGORIES.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name.en}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((loc) => (
          <div key={loc.id} className="rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-muted">
                  {loc.district} · <span className="capitalize">{loc.tier}</span> ·{" "}
                  {loc.phaseStatus === "phase1" ? "Phase 1 Launch Hub" : "Corridor Expansion"}
                </p>
                <h2 className="mt-1.5 font-display text-2xl text-ink">{loc.name}</h2>
              </div>
              <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{loc.note[locale]}</p>
            <div className="mt-4 border-t border-line pt-4">
              <p className="text-xs font-medium text-muted">Sample pickup landmarks</p>
              <p className="mt-1 text-sm text-ink">{loc.landmarks.join(" · ")}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-line bg-paper-deep/60 p-6 sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl text-ink">Need a corridor or district partnership?</h2>
          <p className="mt-1 text-sm text-muted">
            Fleet operators and local town associations can register early interest ahead of January 26, 2027.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 sm:mt-0">
          <Link
            href="/partnerships"
            className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-ink"
          >
            Business Partnerships
          </Link>
          <a
            href={BRAND.contactTel}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface px-5 text-sm font-semibold text-ink tabular"
          >
            <Phone className="size-4 text-accent" aria-hidden="true" />
            {BRAND.contactDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
