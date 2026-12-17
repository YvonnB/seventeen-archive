'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Command, Menu, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SearchDialog } from './SearchDialog';

const NAV = [
  { label: 'Archive', href: '/' },
  { label: 'Members', href: '/members/' },
  { label: 'Units', href: '/units/' },
  { label: 'Music', href: '/music/' },
  { label: 'Stages', href: '/videos/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Variety', href: '/variety/' },
  { label: 'MINITEEN', href: '/miniteen/' },
  { label: 'Shop', href: '/merch/' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [open]);

  const active = useMemo(() => {
    if (pathname === '/') return '/';
    return NAV.find((item) => item.href !== '/' && pathname.startsWith(item.href))?.href ?? '';
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled ? 'border-b border-line/80 bg-paper/88 shadow-[0_18px_50px_-42px_rgba(26,25,29,0.7)] backdrop-blur-xl' : 'bg-paper/50 backdrop-blur-md',
        )}
      >
        <div className="gradient-rose h-[3px] w-full opacity-80" />
        <div className="page-shell flex h-[70px] items-center justify-between gap-5">
          <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="SEVENTEEN ARCHIVE home">
            <span className="relative grid h-9 w-9 place-items-center">
              <svg viewBox="0 0 40 40" className="h-9 w-9 transition-transform duration-700 group-hover:rotate-45" aria-hidden>
                <rect x="7.5" y="7.5" width="25" height="25" fill="none" stroke="#1A191D" strokeWidth="1.1" transform="rotate(45 20 20)" />
                <rect x="13.5" y="13.5" width="13" height="13" fill="none" stroke="#1A191D" strokeWidth="0.8" transform="rotate(45 20 20)" opacity="0.5" />
                <circle cx="20" cy="20" r="2" fill="#CE6E6C" />
              </svg>
            </span>
            <span className="leading-none">
              <span className="display block text-[25px] leading-none tracking-[-0.03em]">SEVENTEEN</span>
              <span className="mono mt-1 block text-[8px] tracking-[0.42em] text-muted">ARCHIVE</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-[22px] xl:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors',
                  active === item.href ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                {item.label}
                <span
                  className={cn(
                    'absolute -bottom-0.5 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-rose-500 transition-opacity',
                    active === item.href ? 'opacity-100' : 'opacity-0',
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="group hidden h-9 items-center gap-3 rounded-full border border-line bg-cream/60 pl-3.5 pr-2.5 text-muted transition-colors hover:border-ink/30 hover:text-ink sm:flex"
              aria-label="Search the archive"
            >
              <Search size={13} strokeWidth={1.8} />
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">Search</span>
              <kbd className="hidden items-center gap-0.5 rounded-full border border-line bg-paper px-1.5 py-1 font-mono text-[8px] text-muted lg:flex">
                <Command size={8} /> K
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-cream/60 sm:hidden"
              aria-label="Search the archive"
            >
              <Search size={15} />
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-cream/60 xl:hidden"
              aria-expanded={open}
              aria-label="Toggle menu"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {open && (
          <div ref={menuRef} className="border-t border-line bg-paper/97 px-4 pb-6 pt-3 backdrop-blur-xl xl:hidden">
            <div className="grid grid-cols-2 gap-x-4 sm:grid-cols-4">
              {NAV.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'group flex items-baseline justify-between border-b border-line/70 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em]',
                    active === item.href ? 'text-ink' : 'text-muted',
                  )}
                >
                  <span>{item.label}</span>
                  <span className="mono text-[8px] text-muted/60">{String(index + 1).padStart(2, '0')}</span>
                </Link>
              ))}
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-muted">
              An independent, non-commercial archive. Press <span className="mono rounded border border-line px-1">⌘K</span> to search.
            </p>
          </div>
        )}
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
