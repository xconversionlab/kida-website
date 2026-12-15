import { BRAND } from "@/lib/brand";
import type { VehicleCategoryId } from "@/lib/vehicles";

/**
 * Official Kida slanted K-with-curved-highway-road emblem.
 * Uses transparent negative-space road gaps and dashed lane markings
 * so it adapts cleanly to any light or dark surface via `currentColor`.
 */
export function BrandMark({ className = "h-8 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 84" className={className} aria-hidden="true">
      {/* Upper slanted K stem + upper-right arm */}
      <path
        fill="currentColor"
        d="M15 51 L26.5 21 C30 12 36 8 46 8 L59 8 L50 25 L64 8 L93 8 L58 37 C64 35 69 34 74 34 C54 34 32 40 15 51 Z"
      />
      {/* Curved highway ribbon with perspective dashed centerline cutouts */}
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M4 78 C19 54 43 38 80 35.5 C55 44 42 58 34 78 Z
           M15.5 74 L21.5 64.5 L28 64.5 L22.5 74 Z
           M26.5 59.5 L32.5 52 L38 52 L32.5 59.5 Z
           M39 48 L45.5 43 L50 43 L44 48 Z"
      />
      {/* Lower-right K leg */}
      <path
        fill="currentColor"
        d="M44.5 51 C50.5 46 57.5 42 64.5 39.5 L88 71.5 C90 74.5 88 78 84 78 L68 78 C64.5 78 62.5 76.5 60.5 73.5 Z"
      />
    </svg>
  );
}

export function BrandLockup({
  variant = "header",
}: {
  variant?: "header" | "footer" | "showcase";
}) {
  if (variant === "header") {
    return (
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
        <BrandMark className="h-8 w-10 shrink-0 text-ink" />
        <span className="inline-flex items-baseline gap-1.5 font-display text-xl font-semibold tracking-tight leading-none">
          <span>
            <span className="text-ink">Ki</span>
            <span className="text-accent">da</span>
          </span>
          <span className="text-muted/60 font-normal" aria-hidden="true">|</span>
          <span lang="mr" className="text-[1.06rem] font-semibold">
            <span className="text-ink">कि</span>
            <span className="text-accent">डा</span>
          </span>
        </span>
      </span>
    );
  }

  const isShowcase = variant === "showcase";

  return (
    <div className="inline-flex items-center gap-3.5">
      <BrandMark className={isShowcase ? "h-14 w-16 shrink-0 text-ink" : "h-10 w-12 shrink-0 text-ink"} />
      <div className="min-w-0">
        <div
          className={
            isShowcase
              ? "flex items-baseline gap-2 font-display text-3xl font-semibold tracking-tight leading-none"
              : "flex items-baseline gap-1.5 font-display text-2xl font-semibold tracking-tight leading-none"
          }
        >
          <span>
            <span className="text-ink">Ki</span>
            <span className="text-accent">da</span>
          </span>
          <span className="text-muted/60 font-normal" aria-hidden="true">|</span>
          <span lang="mr">
            <span className="text-ink">कि</span>
            <span className="text-accent">डा</span>
          </span>
        </div>
        <p className={isShowcase ? "mt-1.5 text-xs font-medium text-ink sm:text-sm" : "mt-1 text-[11px] font-medium text-ink"}>
          {BRAND.legalName}
        </p>
        <p lang="mr" className={isShowcase ? "text-xs text-muted sm:text-sm" : "text-[11px] text-muted"}>
          {BRAND.legalNameMr}
        </p>
      </div>
    </div>
  );
}

export function VehicleIllustration({
  id,
  className = "h-12 w-20",
}: {
  id: VehicleCategoryId;
  className?: string;
}) {
  if (id === "bike") {
    return (
      <svg viewBox="0 0 96 48" className={className} aria-hidden="true">
        <circle cx="22" cy="34" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="74" cy="34" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M22 34h18l10-14h16l8 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M46 20h12" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="58" cy="18" r="3" fill="var(--color-primary)" />
      </svg>
    );
  }
  if (id === "auto") {
    return (
      <svg viewBox="0 0 96 48" className={className} aria-hidden="true">
        <circle cx="24" cy="36" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="70" cy="36" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M16 36h64" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M28 36V22h34l10 14"
          fill="var(--color-accent-soft)"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M30 22c6-8 24-8 30 0"
          fill="var(--color-primary)"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path d="M40 26h10" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (id === "mini") {
    return (
      <svg viewBox="0 0 96 48" className={className} aria-hidden="true">
        <path
          d="M14 32c2-10 10-16 22-16h18c8 0 14 4 18 10l6 6H14Z"
          fill="var(--color-primary-soft)"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="34" r="6" fill="var(--color-surface)" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="70" cy="34" r="6" fill="var(--color-surface)" stroke="currentColor" strokeWidth="2.5" />
        <path d="M38 18v10M54 17v11" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (id === "sedan") {
    return (
      <svg viewBox="0 0 96 48" className={className} aria-hidden="true">
        <path
          d="M10 32c4-6 10-14 22-14h20c8 0 14 4 20 10l8 4H10Z"
          fill="var(--color-paper-deep)"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="28" cy="34" r="6" fill="var(--color-surface)" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="72" cy="34" r="6" fill="var(--color-surface)" stroke="currentColor" strokeWidth="2.5" />
        <path d="M36 18l6 10M58 18l4 10" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 48" className={className} aria-hidden="true">
      <path
        d="M12 34V20c0-4 4-8 10-8h40c10 0 16 6 20 14l4 8H12Z"
        fill="var(--color-primary)"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M24 16v12M40 16v12M56 16v12" stroke="var(--color-primary-ink)" strokeWidth="2" />
      <circle cx="28" cy="36" r="6" fill="var(--color-surface)" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="72" cy="36" r="6" fill="var(--color-surface)" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}
