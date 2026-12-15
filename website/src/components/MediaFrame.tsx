"use client";

import { useState } from "react";
import { Car } from "lucide-react";

export function MediaFrame({
  src,
  alt,
  className = "aspect-[16/9]",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-paper-deep p-6 text-center text-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <Car className="size-8 text-primary" aria-hidden="true" />
        <p className="max-w-xs text-sm font-medium text-ink">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`kida-media overflow-hidden rounded-2xl border border-line bg-paper-deep ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  );
}
