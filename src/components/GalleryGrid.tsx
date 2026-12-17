"use client";

import { useMemo, useState } from "react";
import { gallery, asset, type GalleryItem } from "@/lib/site";
import Img from "./Img";

const BATCH = 36;
const ALL = "全部";
const ARCHIVE = "archive";

/**
 * Gallery filters, two levels (site owner's spec, 2026-12-11):
 * year first (with counts), then month within the chosen year (with
 * counts). 679 photos carry a real date (2024: 241, 2025: 292, 2026: 146)
 * and break down by month; the 767 Archive photos have no date in the
 * source data, so they stay a single "Archive · 无日期" bucket — no
 * year or month is invented for them.
 */
export default function GalleryGrid() {
  const yearBuckets = useMemo(() => {
    const counts = new Map<string, number>();
    for (const g of gallery) {
      const y = g.year || ARCHIVE;
      counts.set(y, (counts.get(y) || 0) + 1);
    }
    const dated = [...counts.keys()].filter((y) => y !== ARCHIVE).sort().reverse();
    return [
      { key: ALL, label: ALL, count: gallery.length },
      ...dated.map((y) => ({ key: y, label: `${y} 年`, count: counts.get(y) || 0 })),
      ...(counts.has(ARCHIVE)
        ? [{ key: ARCHIVE, label: "Archive · 无日期", count: counts.get(ARCHIVE) || 0 }]
        : []),
    ];
  }, []);

  const [year, setYear] = useState(ALL);
  const [month, setMonth] = useState(ALL);
  const [shown, setShown] = useState(BATCH);

  const monthBuckets = useMemo(() => {
    if (year === ALL || year === ARCHIVE) return [];
    const counts = new Map<string, number>();
    for (const g of gallery) {
      if ((g.year || ARCHIVE) !== year) continue;
      const m = (g.date || "").slice(5, 7);
      if (m) counts.set(m, (counts.get(m) || 0) + 1);
    }
    const months = [...counts.keys()].sort().reverse();
    return [
      { key: ALL, label: "全部月份", count: months.reduce((n, m) => n + (counts.get(m) || 0), 0) },
      ...months.map((m) => ({
        key: m,
        label: `${Number(m)} 月`,
        count: counts.get(m) || 0,
      })),
    ];
  }, [year]);

  const list = useMemo(
    () =>
      gallery.filter((g) => {
        if (year !== ALL && (g.year || ARCHIVE) !== year) return false;
        if (month !== ALL && (g.date || "").slice(5, 7) !== month) return false;
        return true;
      }),
    [year, month]
  );
  const items: GalleryItem[] = list.slice(0, shown);

  const pickYear = (y: string) => {
    setYear(y);
    setMonth(ALL);
    setShown(BATCH);
  };
  const pickMonth = (m: string) => {
    setMonth(m);
    setShown(BATCH);
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        {yearBuckets.map((b) => (
          <button
            key={b.key}
            type="button"
            onClick={() => pickYear(b.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${b.key === year ? "bg-ink text-white" : "bg-white"}`}
          >
            {b.label} · {b.count} 张
          </button>
        ))}
      </div>
      {monthBuckets.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {monthBuckets.map((b) => (
            <button
              key={b.key}
              type="button"
              onClick={() => pickMonth(b.key)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                b.key === month ? "bg-serenity text-white" : "bg-white text-muted"
              }`}
            >
              {b.label} · {b.count} 张
            </button>
          ))}
        </div>
      )}
      {year === ARCHIVE && (
        <p className="mb-6 text-sm text-muted">
          这 {list.length} 张在官方图库里没有标注日期，无法按年月分类，单独放在 Archive 一档。
        </p>
      )}
      <p className="mb-6 text-sm text-muted">
        当前筛选 {list.length} 张
        {year !== ALL && year !== ARCHIVE ? ` · ${year} 年` : ""}
        {month !== ALL ? ` ${Number(month)} 月` : ""}
      </p>
      <div className="columns-2 gap-3 sm:columns-3 lg:columns-4">
        {items.map((g) => (
          <a
            key={g.id}
            href={g.sourceUrl || asset(g.path || "")}
            target="_blank"
            rel="noreferrer"
            className="mb-3 block break-inside-avoid overflow-hidden rounded-xl bg-white"
          >
            <Img
              src={g.path}
              fallback={g.sourceUrl}
              alt={g.title || g.id}
              className="w-full object-cover"
            />
            <p className="px-2 py-1.5 text-xs text-muted">
              {g.date || g.year || ""} {g.title && g.title !== "svt_e" && g.title !== "SVT" && g.title !== "svt" ? `· ${g.title}` : ""}
            </p>
          </a>
        ))}
      </div>
      {shown < list.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShown((n) => n + BATCH)}
            className="rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white"
          >
            加载更多（{shown} / {list.length}）
          </button>
        </div>
      )}
    </div>
  );
}
