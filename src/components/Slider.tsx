"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Horizontal slider (spec §5–6): ~3 cards per screen + peek, arrows, dots,
 * counter, wheel-to-horizontal, hover auto-slide (optional), loop back.
 * Album sliders pass auto={false}: auto-advance once swallowed clicks
 * when a card slid away between mousedown and mouseup.
 */
export default function Slider({
  children, auto = true, label,
}: {
  children: React.ReactNode;
  auto?: boolean;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const step = useCallback(() => {
    const el = ref.current;
    if (!el) return 240;
    return el.clientWidth * 0.8;
  }, []);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const s = step();
    setPages(Math.max(1, Math.ceil(el.scrollWidth / s)));
    setPage(Math.min(Math.max(0, Math.round(el.scrollLeft / s)), Math.max(0, Math.ceil(el.scrollWidth / s) - 1)));
  }, [step]);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  // hover auto-slide ~one card per 3s; loops back to start
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => {
      const el = ref.current;
      if (!el || !hoverRef.current) return;
      if (document.documentElement.getAttribute("data-reduced-motion") === "1") return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step(), behavior: "smooth" });
    }, 3000);
    return () => clearInterval(t);
  }, [auto, step]);

  // wheel: vertical wheel amount scrolls the band horizontally
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    const atStart = el.scrollLeft <= 8;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step(), behavior: "smooth" });
  };

  return (
    <div
      className="relative w-full min-w-0 max-w-full overflow-hidden"
      onMouseEnter={() => { hoverRef.current = true; }}
      onMouseLeave={() => { hoverRef.current = false; }}
    >
      <div
        ref={ref}
        onScroll={update}
        className="slider-scroll flex w-full min-w-0 max-w-full gap-4 overflow-x-auto overscroll-x-contain scroll-smooth snap-x snap-mandatory pb-2"
        role="region"
        aria-label={label || "slider"}
      >
        {children}
      </div>
      <div className="mt-3 flex min-w-0 items-center justify-between gap-3">
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="previous"
            onClick={() => go(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white transition hover:bg-serenity"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="next"
            onClick={() => go(1)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white transition hover:bg-serenity"
          >
            <ChevronRight size={18} />
          </button>
          <span className="ml-2 text-sm text-muted">
            {page + 1} / {pages}
          </span>
        </div>
        <div className="flex min-w-0 flex-wrap justify-end gap-1.5 overflow-hidden">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`page ${i + 1}`}
              onClick={() => ref.current?.scrollTo({ left: i * step(), behavior: "smooth" })}
              className={`h-2 w-2 rounded-full ${i === page ? "bg-serenity" : "bg-ink/20"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
