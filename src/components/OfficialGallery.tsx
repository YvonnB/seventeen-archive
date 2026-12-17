'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Images, Maximize2, X } from 'lucide-react';
import { asset, cn } from '@/lib/utils';
import type { GalleryImage } from '@/lib/types';

type YearOption = { year: string; count: number; label: string };

const PAGE_SIZE = 36;

function galleryDateLabel(image: GalleryImage) {
  if (!image.date) return 'Undated';
  const [year, month, day] = image.date.split('-');
  return `${year}.${month}.${day}`;
}

export function OfficialGallery({
  images,
  years,
}: {
  images: GalleryImage[];
  years: YearOption[];
}) {
  const [year, setYear] = useState('all');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [activeId, setActiveId] = useState<string | null>(null);

  const filtered = useMemo(
    () => (year === 'all' ? images : images.filter((image) => image.year === year)),
    [images, year],
  );

  const shown = filtered.slice(0, visible);

  const activeIndex = useMemo(
    () => (activeId ? filtered.findIndex((image) => image.id === activeId) : -1),
    [activeId, filtered],
  );
  const active = activeIndex >= 0 ? filtered[activeIndex] : null;

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [year]);

  const step = useCallback(
    (direction: number) => {
      if (activeIndex < 0 || filtered.length === 0) return;
      const next = (activeIndex + direction + filtered.length) % filtered.length;
      setActiveId(filtered[next].id);
    },
    [activeIndex, filtered],
  );

  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveId(null);
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [active, step]);

  return (
    <div>
      <div className="sticky top-[70px] z-30 -mx-4 border-y border-line/80 bg-paper/92 backdrop-blur-xl md:-mx-6">
        <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <div className="flex flex-wrap items-center gap-1.5 sm:flex-nowrap sm:overflow-x-auto sm:pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <YearTab
              active={year === 'all'}
              onClick={() => setYear('all')}
              label="All frames"
              count={images.length}
            />
            {years.map((option) => (
              <YearTab
                key={option.year}
                active={year === option.year}
                onClick={() => setYear(option.year)}
                label={option.label}
                count={option.count}
              />
            ))}
          </div>
          <p className="mono shrink-0 text-[8px] uppercase tracking-[0.16em] text-muted">
            {filtered.length.toLocaleString('en-US')} frames
            <span className="mx-2 text-line">/</span>
            {year === 'all' ? '2024—2026 + archive' : year === 'archive' ? 'undated' : year}
          </p>
        </div>
      </div>

      <div className="mt-7 columns-2 gap-2.5 sm:columns-3 lg:columns-4 xl:gap-3">
        {shown.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveId(image.id)}
            className="group relative mb-2.5 block w-full break-inside-avoid overflow-hidden bg-cream text-left outline-none ring-rose-300 transition focus-visible:ring-2 xl:mb-3"
            aria-label={`Open ${galleryDateLabel(image)} gallery frame ${index + 1}`}
          >
            <img
              src={asset(image.path)}
              alt={`SEVENTEEN official gallery — ${galleryDateLabel(image)}`}
              width={image.width}
              height={image.height}
              loading={index < 8 ? 'eager' : 'lazy'}
              decoding="async"
              className="h-auto w-full object-cover transition duration-700 ease-out group-hover:scale-[1.025]"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-1.5 items-center justify-between gap-2 px-2.5 pb-2 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="mono text-[7px] uppercase tracking-[0.12em] text-cream/90">
                {image.year === 'archive' ? 'Archive' : galleryDateLabel(image)}
              </span>
              <Maximize2 size={11} className="text-cream/80" />
            </span>
            <span className="mono absolute left-2 top-2 bg-ink/55 px-1.5 py-0.5 text-[6px] uppercase tracking-[0.12em] text-cream/80 opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
              {String(index + 1).padStart(3, '0')}
            </span>
          </button>
        ))}
      </div>

      {shown.length < filtered.length ? (
        <div className="mt-8 flex flex-col items-center gap-4 border-t border-line/70 pt-8">
          <p className="mono text-[8px] uppercase tracking-[0.16em] text-muted">
            {shown.length.toLocaleString('en-US')} / {filtered.length.toLocaleString('en-US')} frames
          </p>
          <button
            type="button"
            onClick={() => setVisible((value) => value + PAGE_SIZE)}
            className="group inline-flex h-11 items-center gap-2.5 border border-ink/25 px-5 text-[8px] font-bold uppercase tracking-[0.16em] transition hover:border-ink hover:bg-ink hover:text-cream"
          >
            Load more frames
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      ) : (
        <div className="mt-8 flex items-center justify-center gap-2 border-t border-line/70 pt-8">
          <Images size={12} className="text-muted" />
          <p className="mono text-[8px] uppercase tracking-[0.16em] text-muted">
            End of the contact sheet · {filtered.length.toLocaleString('en-US')} frames
          </p>
        </div>
      )}

      {active ? (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-[#121115] text-cream"
          role="dialog"
          aria-modal="true"
          aria-label="Official gallery viewer"
          onClick={() => setActiveId(null)}
        >
          <div
            className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 md:px-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="mono text-[8px] uppercase tracking-[0.18em] text-cream/45">
                PLEDIS GALLERY
              </span>
              <span className="h-3 w-px bg-white/20" />
              <span className="mono text-[8px] uppercase tracking-[0.16em] text-cream/70">
                {String(activeIndex + 1).padStart(3, '0')} / {filtered.length.toLocaleString('en-US')}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {active.sourceUrl ? (
                <a
                  href={active.sourceUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mono hidden h-9 items-center gap-1.5 border border-white/15 px-3 text-[7px] uppercase tracking-[0.14em] text-cream/65 transition hover:border-white/40 hover:text-cream sm:inline-flex"
                >
                  Official original <ExternalLink size={10} />
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="grid h-9 w-9 place-items-center border border-white/15 text-cream/70 transition hover:border-white/40 hover:text-cream"
                aria-label="Close gallery viewer"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 md:px-16 md:py-6"
            onClick={() => setActiveId(null)}
          >
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
              className="absolute left-2 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/25 text-cream/75 backdrop-blur transition hover:border-white/50 hover:text-cream md:left-5"
              aria-label="Previous frame"
            >
              <ArrowLeft size={16} />
            </button>

            <img
              key={active.id}
              src={asset(active.path)}
              alt={`SEVENTEEN official gallery — ${galleryDateLabel(active)}`}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[calc(100vh-10rem)] max-w-full object-contain shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
            />

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
              className="absolute right-2 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/25 text-cream/75 backdrop-blur transition hover:border-white/50 hover:text-cream md:right-5"
              aria-label="Next frame"
            >
              <ArrowRight size={16} />
            </button>
          </div>

          <div
            className="flex flex-col gap-2 border-t border-white/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between md:px-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="display text-[1.45rem] leading-none text-cream">
                {active.year === 'archive' ? 'Archive' : galleryDateLabel(active)}
              </span>
              <span className="mono text-[7px] uppercase tracking-[0.16em] text-cream/35">
                {active.width} × {active.height} px
              </span>
              {active.date ? (
                <span className="mono text-[7px] uppercase tracking-[0.16em] text-cream/35">
                  {active.year}
                </span>
              ) : null}
            </div>
            <div className="flex items-center justify-between gap-4">
              <a
                href={active.sourceUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mono inline-flex h-8 items-center gap-1.5 border border-white/15 px-2.5 text-[7px] uppercase tracking-[0.14em] text-cream/55 transition hover:border-white/35 hover:text-cream sm:hidden"
              >
                Official original <ExternalLink size={9} />
              </a>
              <p className="mono hidden text-[7px] uppercase tracking-[0.14em] text-cream/30 sm:block">
                ← → to browse · Esc to close
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function YearTab({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex h-8 shrink-0 items-center gap-2 border px-3 text-[8px] font-semibold uppercase tracking-[0.12em] transition',
        active
          ? 'border-ink bg-ink text-cream'
          : 'border-line bg-cream/60 text-muted hover:border-ink/35 hover:text-ink',
      )}
    >
      {label}
      <span className={cn('mono text-[7px]', active ? 'text-cream/45' : 'text-muted/60')}>
        {count.toLocaleString('en-US')}
      </span>
    </button>
  );
}
