"use client";

import { useState } from "react";
import { asset } from "@/lib/site";

/**
 * Image with graceful fallback: local path first, optional remote fallback,
 * then a plain title block (never a broken image icon).
 */
export default function Img({
  src, fallback, alt, className, eager,
}: {
  src?: string;
  fallback?: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [triedFallback, setTriedFallback] = useState(false);
  const url = src ? asset(src) : "";
  if (!url || (failed && !fallback) || (failed && triedFallback)) {
    return (
      <div className={`flex items-center justify-center bg-serenityCard text-center ${className || ""}`}>
        <span className="px-3 font-serif text-lg font-bold text-ink/70">{alt}</span>
      </div>
    );
  }
  return (
    <img
      src={failed && fallback ? fallback : url}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      className={className}
      onError={() => {
        if (fallback && !triedFallback) setTriedFallback(true);
        else setFailed(true);
      }}
    />
  );
}
