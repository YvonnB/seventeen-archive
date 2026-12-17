'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { searchIndex, type SearchResult } from '@/lib/data';
import { cn } from '@/lib/utils';

const TYPE_ORDER = ['Member', 'Unit', 'Song', 'Stage', 'Gallery', 'Variety', 'MINITEEN', 'Merch'];

const QUICK = [
  { label: 'Pi Cheolin', query: 'Pi Cheolin' },
  { label: 'HAPPY BURSTDAY', query: 'HAPPY BURSTDAY' },
  { label: 'JxJ', query: 'JxJ' },
  { label: 'Logic Night', query: 'Logic Night' },
  { label: 'Lightstick', query: 'Lightstick' },
];

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setCursor(0);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const pool = normalized
      ? searchIndex.filter((item) => `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase().includes(normalized))
      : searchIndex.filter((item) => item.type === 'Member').slice(0, 12);
    return [...pool]
      .sort((a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type))
      .slice(0, 18);
  }, [query]);

  useEffect(() => setCursor(0), [query]);

  if (!open) return null;

  const go = (result: SearchResult) => {
    onClose();
    router.push(result.href);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[8vh] sm:pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search">
      <button type="button" aria-label="Close search" className="absolute inset-0 cursor-default bg-ink/35 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[760px] overflow-hidden rounded-[20px] border border-white/50 bg-cream shadow-[0_50px_140px_-40px_rgba(26,25,29,0.6)] rise">
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Search size={17} className="shrink-0 text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setCursor((v) => Math.min(v + 1, results.length - 1));
              }
              if (event.key === 'ArrowUp') {
                event.preventDefault();
                setCursor((v) => Math.max(v - 1, 0));
              }
              if (event.key === 'Enter' && results[cursor]) go(results[cursor]);
            }}
            placeholder="Search members, songs, stages, variety, MINITEEN…"
            className="h-10 w-full bg-transparent text-[15px] outline-none placeholder:text-muted/70"
            aria-label="Search query"
          />
          <button type="button" onClick={onClose} className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-muted hover:text-ink" aria-label="Close">
            <X size={14} />
          </button>
        </div>

        {!query && (
          <div className="flex flex-wrap items-center gap-2 border-b border-line/70 px-5 py-3">
            <span className="mono mr-1 text-[8px] text-muted">Try</span>
            {QUICK.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setQuery(item.query)}
                className="rounded-full border border-line px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:border-ink/25 hover:text-ink"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        <div className="max-h-[56vh] overflow-y-auto overscroll-contain p-2">
          {results.length === 0 ? (
            <div className="px-5 py-12 text-center">
              <p className="display text-3xl italic text-muted">No record found.</p>
              <p className="mt-2 text-xs text-muted">Try a member, era, unit or song title.</p>
            </div>
          ) : (
            results.map((result, index) => (
              <Link
                key={result.id}
                href={result.href}
                onClick={onClose}
                onMouseEnter={() => setCursor(index)}
                className={cn(
                  'group flex items-center gap-4 rounded-xl px-3 py-3 transition-colors',
                  cursor === index ? 'bg-rose-50' : 'hover:bg-rose-50/60',
                )}
              >
                <span className="mono grid w-14 shrink-0 place-items-center rounded-md border border-line/80 bg-paper py-1 text-[8px] text-muted">
                  {result.type}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold">{result.title}</span>
                  <span className="block truncate text-[11px] text-muted">{result.subtitle}</span>
                </span>
                <ArrowUpRight size={14} className="shrink-0 text-muted/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </Link>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line bg-paper/60 px-5 py-2.5 text-[9px] text-muted">
          <span className="mono">{results.length} records</span>
          <span className="hidden items-center gap-3 sm:flex">
            <span>↑↓ navigate</span>
            <span>↵ open</span>
            <span>esc close</span>
          </span>
        </div>
      </div>
    </div>
  );
}
