"use client";

import { useEffect, useState } from "react";

export type VarietySection = {
  id: string;
  label: string;
  count?: number;
  /** 1 = sub-item (GOING years), indented in the sidebar. */
  level?: 0 | 1;
};

/**
 * Variety page section nav (site owner's spec, 2026-12-11): a fixed
 * left sidebar on desktop, a horizontally scrollable tag bar pinned
 * under the top nav on mobile. Clicking smooth-scrolls to the section;
 * the section currently in view is highlighted (IntersectionObserver,
 * band just below the fixed nav).
 */
export default function VarietyNav({
  sections,
  ariaLabel = "综艺板块",
}: {
  sections: VarietySection[];
  ariaLabel?: string;
}) {
  const [active, setActive] = useState(sections[0]?.id || "");

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      // Active band: just under the fixed h-16 nav, upper third of screen.
      { rootMargin: "-96px 0px -65% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  const jump = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      {/* Mobile / tablet: tag bar pinned under the top nav. */}
      <nav
        aria-label={ariaLabel}
        className="no-scrollbar sticky top-16 z-30 -mx-4 mb-6 flex gap-2 overflow-x-auto bg-[#F4F7FC]/90 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden"
      >
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={(e) => jump(e, s.id)}
            aria-current={active === s.id ? "true" : undefined}
            className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold transition ${
              active === s.id
                ? "bg-[#4E6FA8] text-white shadow-sm"
                : "bg-white text-ink shadow-sm"
            } ${s.level === 1 ? "text-xs" : ""}`}
          >
            {s.label}
            {s.count !== undefined && <span className="ml-1 opacity-70">{s.count}</span>}
          </a>
        ))}
      </nav>

      {/* Desktop: fixed left sidebar. */}
      <aside className="hidden w-52 shrink-0 lg:block">
        <nav
          aria-label={ariaLabel}
          className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2"
        >
          <p className="mb-3 px-3 text-xs font-bold uppercase tracking-[0.18em] text-muted">
            板块
          </p>
          <ul className="space-y-0.5">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => jump(e, s.id)}
                  aria-current={active === s.id ? "true" : undefined}
                  className={`flex items-baseline justify-between gap-2 rounded-xl px-3 py-2 transition ${
                    s.level === 1 ? "ml-4 text-sm" : "font-semibold"
                  } ${
                    active === s.id
                      ? "bg-[#4E6FA8] font-bold text-white shadow-sm"
                      : "text-ink hover:bg-white"
                  }`}
                >
                  <span className="truncate">{s.label}</span>
                  {s.count !== undefined && (
                    <span className={`shrink-0 text-xs ${active === s.id ? "font-semibold text-white/90" : "text-muted"}`}>
                      {s.count}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
