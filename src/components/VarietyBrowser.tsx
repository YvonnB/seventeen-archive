"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Play, Search } from "lucide-react";
import {
  members,
  type InsideSeventeen,
  type Variety,
  type VarietyAppearance,
} from "@/lib/site";
import { VarietyCard } from "./Cards";

/**
 * Variety page, YouTube-home style (site owner's spec, 2026-12-24,
 * revised same day): seven filter chips on top （全部 / GOING SEVENTEEN /
 * 团体综艺 / 成员自制 / 外部出演 / 幕后花絮 / SVT Record), search by title/member,
 * everything sorted newest first, one interleaved timeline in 全部.
 *
 * - GOING / 团体综艺 / 成员自制 render as video cards (click through
 *   to /variety/[id]/). 团体综艺 is curated in app/variety/page.tsx to
 *   dedicated full-group shows only — no GOING episodes in it.
 * - 外部出演 (appearances) have no cover art yet: full-width list
 *   rows. The two dedicated group shows without episode cards
 *   （十三少年漂流记 is carded; NANA民宿 / SEVENTEEN PROJECT are not)
 *   also appear under 团体综艺， but only once in 全部.
 * - 幕后花絮 ([INSIDE SEVENTEEN], master table v34): thumbnail cards
 *   clicking through to the embedded player /variety/inside/[id]/.
 *   Upload dates are approximate, so cards show year-month only.
 * - SVT Record ([SVT Record], master table v35): same card/player
 *   pattern at /variety/record/[id]/; SVT Record cards that used to
 *   sit in 成员自制 are curated out in app/variety/page.tsx so no
 *   video shows in two sections.
 */

type Filter = "all" | "going" | "group" | "member" | "appearance" | "inside" | "record";

const PAGE_SIZE = 48;

/** Dedicated full-group shows that live in the appearances table
 *  (no episode cards in variety.json) but belong in 团体综艺 too. */
const GROUP_APPEARANCE_TITLES = new Set(["NANA民宿", "SEVENTEEN PROJECT：出道大作战"]);

const memberName = (id: string) => members.find((m) => m.id === id)?.name || id;

function cardSearchText(v: Variety): string {
  return [v.title, v.episode || "", ...(v.memberIds || []).map(memberName)]
    .join(" ")
    .toLowerCase();
}

function appearanceSearchText(a: VarietyAppearance): string {
  return [a.title, a.titleOriginal || "", a.members || "", a.platform || "", a.episode || ""]
    .join(" ")
    .toLowerCase();
}

function AppearanceRow({ item }: { item: VarietyAppearance }) {
  const hasLink = Boolean(item.youtube || item.bilibili);
  return (
    <div className="flex min-w-0 flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-4">
      <div className="shrink-0 text-sm font-semibold text-muted sm:w-24">
        {item.date || "日期待补"}
      </div>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-2 font-semibold">
          <span className="break-words">{item.title}</span>
          {item.pendingVerify && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-700">
              待核验
            </span>
          )}
          {item.type && (
            <span className="rounded-full bg-serenityCard px-2 py-0.5 text-[11px] font-bold text-[#4E6FA8]">
              {item.type}
            </span>
          )}
        </p>
        <p className="mt-0.5 break-words text-sm text-muted">
          {[item.members || "", item.platform || "", item.episode || ""]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {item.youtube && (
          <a
            href={item.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#FF0033] px-4 py-2 text-sm font-semibold text-white"
          >
            YouTube <ExternalLink size={13} />
          </a>
        )}
        {item.bilibili && (
          <a
            href={item.bilibili}
            target="_blank"
            rel="noreferrer"
            className={
              item.youtube
                ? "inline-flex items-center gap-1 rounded-full border border-[#FB7299]/70 px-3 py-1 text-xs font-semibold text-[#FB7299]"
                : "inline-flex items-center gap-1 rounded-full bg-[#FB7299] px-4 py-2 text-sm font-semibold text-white"
            }
          >
            Bilibili <ExternalLink size={12} />
          </a>
        )}
        {!hasLink && <span className="text-sm text-muted">链接待补</span>}
      </div>
    </div>
  );
}

/** 幕后花絮 / SVT Record card: YouTube thumbnail, click into the
 *  embedded player. */
function YoutubeCard({
  item,
  href,
  label,
}: {
  item: InsideSeventeen;
  href: string;
  label: string;
}) {
  const month = item.date ? item.date.slice(0, 7) : "";
  return (
    <div className="group block w-full min-w-0 overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md">
      <Link
        href={href}
        aria-label={`站内播放 ${item.title}`}
        className="relative block aspect-video w-full overflow-hidden bg-serenityCard"
      >
        {item.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.cover}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center px-4 text-center font-bold text-ink">
            {item.title}
          </span>
        )}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white transition group-hover:scale-110">
            <Play size={18} />
          </span>
        </span>
        {item.duration && (
          <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[11px] font-semibold text-white">
            {item.duration}
          </span>
        )}
      </Link>
      <div className="p-3">
        <p className="line-clamp-2 font-semibold">{item.title}</p>
        <p className="mt-0.5 text-xs text-muted">
          {[label, month ? `${month}（近似）` : ""].filter(Boolean).join(" · ")}
        </p>
        {item.youtube && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <a
              href={item.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#FF0033] px-4 py-2 text-sm font-semibold text-white"
            >
              YouTube <ExternalLink size={13} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function VarietyBrowser({
  cards,
  appearances,
  inside,
  record,
}: {
  cards: Variety[];
  appearances: VarietyAppearance[];
  inside: InsideSeventeen[];
  record: InsideSeventeen[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE_SIZE);

  type Entry = {
    key: string;
    date: string;
    cats: Filter[];
    search: string;
    card?: Variety;
    appearance?: VarietyAppearance;
    insideItem?: InsideSeventeen;
    recordItem?: InsideSeventeen;
  };

  const allEntries = useMemo<Entry[]>(() => {
    const list: Entry[] = [];
    for (const v of cards) {
      const cat = (v.category || "member") as Filter;
      list.push({
        key: `card-${v.id}-${v.title}`,
        date: v.date || "",
        cats: [cat],
        search: cardSearchText(v),
        card: v,
      });
    }
    for (const a of appearances) {
      const cats: Filter[] = GROUP_APPEARANCE_TITLES.has(a.title)
        ? ["appearance", "group"]
        : ["appearance"];
      list.push({
        key: `appearance-${a.id}`,
        date: a.date || "",
        cats,
        search: appearanceSearchText(a),
        appearance: a,
      });
    }
    for (const item of inside) {
      list.push({
        key: `inside-${item.id}`,
        date: item.date || "",
        cats: ["inside"],
        search: item.title.toLowerCase(),
        insideItem: item,
      });
    }
    for (const item of record) {
      list.push({
        key: `record-${item.id}`,
        date: item.date || "",
        cats: ["record"],
        search: item.title.toLowerCase(),
        recordItem: item,
      });
    }
    // Newest first; undated entries sink to the end.
    return list.sort((x, y) => (y.date || "").localeCompare(x.date || ""));
  }, [cards, appearances, inside, record]);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: allEntries.length,
      going: 0,
      group: 0,
      member: 0,
      appearance: 0,
      inside: 0,
      record: 0,
    };
    for (const e of allEntries) for (const cat of e.cats) c[cat] += 1;
    return c;
  }, [allEntries]);

  const chips: { key: Filter; label: string }[] = [
    { key: "all", label: "全部" },
    { key: "going", label: "GOING SEVENTEEN" },
    { key: "group", label: "团体综艺" },
    { key: "member", label: "成员自制" },
    { key: "appearance", label: "外部出演" },
    { key: "inside", label: "幕后花絮" },
    { key: "record", label: "SVT Record" },
  ];

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter(
      (e) =>
        (filter === "all" || e.cats.includes(filter)) &&
        (!q || e.search.includes(q))
    );
  }, [allEntries, filter, query]);

  const visible = entries.slice(0, shown);

  const pick = (key: Filter) => {
    setFilter(key);
    setShown(PAGE_SIZE);
  };

  return (
    <div className="min-w-0">
      <div className="sticky top-16 z-40 -mx-4 bg-[#F4F7FC]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {chips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => pick(chip.key)}
                aria-pressed={filter === chip.key}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  filter === chip.key
                    ? "bg-[#4E6FA8] text-white"
                    : "bg-white text-ink shadow-sm hover:bg-serenityCard"
                }`}
              >
                {chip.label}
                <span className={filter === chip.key ? "ml-1.5 text-white/85" : "ml-1.5 text-muted"}>
                  {counts[chip.key]}
                </span>
              </button>
            ))}
          </div>
          <label className="relative hidden shrink-0 sm:block">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShown(PAGE_SIZE);
              }}
              placeholder="搜标题 / 成员"
              className="w-44 rounded-full border border-serenityLight bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-serenity lg:w-56"
            />
          </label>
        </div>
        <label className="relative mt-2 block sm:hidden">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShown(PAGE_SIZE);
            }}
            placeholder="搜标题 / 成员"
            className="w-full rounded-full border border-serenityLight bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-serenity"
          />
        </label>
      </div>

      {entries.length === 0 ? (
        <p className="py-16 text-center text-muted">没有找到匹配的综艺。</p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((entry) =>
            entry.card ? (
              <VarietyCard key={entry.key} item={entry.card} grid />
            ) : entry.insideItem ? (
              <YoutubeCard
                key={entry.key}
                item={entry.insideItem}
                href={`/variety/inside/${entry.insideItem.id}/`}
                label="幕后花絮"
              />
            ) : entry.recordItem ? (
              <YoutubeCard
                key={entry.key}
                item={entry.recordItem}
                href={`/variety/record/${entry.recordItem.id}/`}
                label="SVT Record"
              />
            ) : entry.appearance ? (
              <div key={entry.key} className="col-span-2 min-w-0 lg:col-span-3 xl:col-span-4">
                <AppearanceRow item={entry.appearance} />
              </div>
            ) : null
          )}
        </div>
      )}

      {shown < entries.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShown((n) => n + PAGE_SIZE)}
            className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-serenityCard"
          >
            加载更多（还剩 {entries.length - shown} 条）
          </button>
        </div>
      )}
    </div>
  );
}
