import type { VehicleCategoryId } from "@/lib/vehicles";

export function BrandMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0E6B5C" />
      <path
        fill="#F3EFE7"
        d="M8.5 7h4.6v7.7L19.4 7h5.4l-6.7 8.1L25.2 25h-5.6l-4.9-7.1-1.6 1.8V25H8.5V7z"
      />
      <circle cx="23.5" cy="9" r="2.2" fill="#C56A1A" />
    </svg>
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
