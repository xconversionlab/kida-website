import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold text-primary">KIDA CABS</p>
      <h1 className="mt-3 font-display text-4xl text-ink">Page not found</h1>
      <p className="mt-3 text-sm text-muted">
        The page you requested is unavailable. Return to the KIDA CABS homepage or explore Ride and Captain portals.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-ink">
          Go Home
        </Link>
        <Link href="/ride" className="inline-flex min-h-11 items-center rounded-xl border border-line bg-surface px-5 text-sm font-semibold text-ink">
          Ride with Kida
        </Link>
      </div>
    </div>
  );
}
