"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/site";
import SearchOverlay from "./SearchOverlay";

/**
 * Top nav (site owner's spec, 2026-12-11; scroll behaviour 2026-12-15):
 * - at the very top of a page the background is transparent (homepage
 *   sea hero, coloured album pages) and text switches white/dark with
 *   whatever is underneath; once the page scrolls (past ~12px) the nav
 *   gains a white frosted background with dark text so body content
 *   passing underneath never overlaps the links unreadably, and
 *   scrolling back to the top restores transparency;
 * - text is white over dark backgrounds and dark over light ones,
 *   switching automatically as the page scrolls. Detection samples what
 *   is actually underneath the nav (elementsFromPoint at three x
 *   positions): an ancestor marked data-nav-theme="dark"|"light" wins,
 *   otherwise the effective background colour's luminance decides, and
 *   for an <img> under the nav its average colour is sampled on a
 *   canvas (same-origin only; failures fall through to the page bg).
 * - the brand (top-left SEVENTEEN ARCHIVE) links home; search sits beside
 *   it as a light-bordered input on desktop, and as a light-bordered icon
 *   button on mobile that opens the search overlay. Esc closes the overlay.
 */

type NavTheme = "dark" | "light"; // the background under the nav

const imgLuminanceCache = new Map<string, number | null>();

function luminanceOf(r: number, g: number, b: number): number {
  // Relative luminance (sRGB), 0 = black, 1 = white.
  const f = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function parseRgb(color: string): [number, number, number, number] | null {
  const m = color.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const parts = m[1].split(",").map((p) => parseFloat(p));
  if (parts.length < 3) return null;
  return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
}

function imageLuminance(img: HTMLImageElement): number | null {
  const src = img.currentSrc || img.src;
  if (!src) return null;
  if (imgLuminanceCache.has(src)) return imgLuminanceCache.get(src) ?? null;
  let lum: number | null = null;
  try {
    if (img.complete && img.naturalWidth > 0) {
      const canvas = document.createElement("canvas");
      canvas.width = 8;
      canvas.height = 8;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (ctx) {
        ctx.drawImage(img, 0, 0, 8, 8);
        const data = ctx.getImageData(0, 0, 8, 8).data;
        let sum = 0;
        let n = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 128) continue;
          sum += luminanceOf(data[i], data[i + 1], data[i + 2]);
          n += 1;
        }
        if (n > 0) lum = sum / n;
      }
    }
  } catch {
    lum = null; // cross-origin image: canvas is tainted, fall through
  }
  imgLuminanceCache.set(src, lum);
  return lum;
}

/** Theme of whatever is painted at (x, y), ignoring the nav itself. */
function themeAtPoint(x: number, y: number): NavTheme | null {
  const stack = document.elementsFromPoint(x, y);
  for (const el of stack) {
    if (el.closest("header")) continue; // the nav itself
    const marked = el.closest<HTMLElement>("[data-nav-theme]");
    if (marked) return marked.dataset.navTheme === "dark" ? "dark" : "light";
    if (el instanceof HTMLImageElement) {
      const lum = imageLuminance(el);
      if (lum !== null) return lum < 0.35 ? "dark" : "light";
      continue;
    }
    // Walk up for the first mostly-opaque background colour.
    let node: Element | null = el;
    while (node && node !== document.documentElement) {
      const bg = parseRgb(getComputedStyle(node).backgroundColor);
      if (bg && bg[3] >= 0.5) {
        return luminanceOf(bg[0], bg[1], bg[2]) < 0.35 ? "dark" : "light";
      }
      node = node.parentElement;
    }
    return "light"; // page background (#F4F7FC) is light
  }
  return null;
}

export default function Nav() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<NavTheme>(pathname === "/" ? "dark" : "light");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const rafRef = useRef(0);

  const probe = useCallback(() => {
    const y = 32; // vertical centre of the h-16 nav
    const xs = [80, window.innerWidth / 2, window.innerWidth - 80];
    let dark = 0;
    let light = 0;
    for (const x of xs) {
      const t = themeAtPoint(Math.min(Math.max(x, 1), window.innerWidth - 1), y);
      if (t === "dark") dark += 1;
      else if (t === "light") light += 1;
    }
    if (dark === 0 && light === 0) return;
    setTheme(dark > light ? "dark" : "light");
  }, []);

  useEffect(() => {
    setScrolled(false);
    setMenuOpen(false);
    const schedule = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(probe);
    };
    // White background once the page itself scrolls past ~12px. The
    // homepage scrolls inside a full-screen snap container instead of
    // the window, so accept scroll events from that container too
    // (marked data-main-scroller); small inner scrollers (sidebar,
    // search results) must not trigger it.
    const onScroll = (e: Event) => {
      const t = e.target;
      let top: number | null = null;
      if (t === document || t === window) top = window.scrollY;
      else if (t instanceof HTMLElement && t.hasAttribute("data-main-scroller")) top = t.scrollTop;
      if (top !== null) setScrolled(top > 12);
      schedule();
    };
    schedule();
    const t1 = setTimeout(schedule, 150);
    const t2 = setTimeout(schedule, 600);
    // capture: true so scrolls of inner containers (the homepage snap
    // scroller) are caught too, not just window scrolls.
    window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", schedule);
    };
  }, [pathname, probe]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSearchOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scrolled (or mobile menu open): white frosted bar, always dark text.
  // At the top: transparent, text follows the background underneath.
  const solid = scrolled || menuOpen;
  const onDark = !solid && theme === "dark";
  const linkCls = onDark
    ? "text-white [text-shadow:0_1px_8px_rgba(29,52,84,0.45)]"
    : "text-ink [text-shadow:0_1px_8px_rgba(255,255,255,0.6)]";
  const borderCls = onDark ? "border-white/60" : "border-[#B9C4D6]";
  const searchTextCls = onDark
    ? "text-white placeholder:text-white/70 [text-shadow:0_1px_8px_rgba(29,52,84,0.45)]"
    : "text-ink placeholder:text-muted";

  const openSearch = (q: string) => {
    setSearchQuery(q);
    setSearchOpen(true);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid
            ? "bg-white/90 shadow-[0_1px_0_rgba(29,29,31,0.08)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[92rem] items-center justify-between gap-6 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <Link href="/" aria-label="SEVENTEEN ARCHIVE — home" className={`shrink-0 text-left leading-none transition-colors duration-300 ${linkCls}`}>
              <span className="block text-[17px] font-extrabold tracking-[0.16em]">SEVENTEEN</span>
              <span className="mt-0.5 block text-[11px] tracking-[0.4em]">ARCHIVE</span>
            </Link>

            {/* Desktop search: light-bordered input beside the brand. Typing
                opens the overlay with the query (results live there). The
                input only shows at xl+, where brand + search + 11 links
                fit without touching; below xl the icon button opens the
                same overlay. The input itself can shrink (min-w-0) so it
                never overlaps the first nav link. */}
            <div className={`hidden min-w-0 items-center gap-2 rounded-full border px-3 py-1.5 transition-colors duration-300 xl:flex ${borderCls}`}>
              <Search size={15} className={onDark ? "shrink-0 text-white" : "shrink-0 text-muted"} />
              <input
                value={searchQuery}
                onChange={(e) => openSearch(e.target.value)}
                onFocus={() => { if (!searchOpen) setSearchOpen(true); }}
                placeholder="搜索歌曲 / 成员 / 节目…"
                aria-label="搜索全站"
                className={`w-44 min-w-0 bg-transparent text-sm outline-none 2xl:w-56 ${searchTextCls}`}
              />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <nav className="hidden items-center gap-4 lg:flex xl:gap-5" aria-label="main">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap text-[15px] font-medium transition-colors duration-300 hover:opacity-70 xl:text-base ${linkCls} ${
                    pathname === item.href || pathname.startsWith(item.href) ? "font-bold underline underline-offset-4" : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Search icon button below xl (mobile + tablet + small
                desktop): light-bordered, opens the same overlay. */}
            <button
              type="button"
              aria-label="搜索"
              onClick={() => setSearchOpen(true)}
              className={`flex items-center justify-center rounded-full border p-2 transition-colors duration-300 xl:hidden ${borderCls} ${linkCls}`}
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              aria-label="menu"
              onClick={() => setMenuOpen((v) => !v)}
              className={`transition-colors duration-300 lg:hidden ${linkCls}`}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-[#D2D2D7] bg-white px-4 py-3 lg:hidden" aria-label="mobile">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-ink"
                >
                  {item.label} {item.zh}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} initialQuery={searchQuery} />
    </>
  );
}
