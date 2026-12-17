'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Disc3, Search, SlidersHorizontal, X } from 'lucide-react';
import { albumMap, albums, getAlbumForSong, memberMap, members, songs, unitMap, units, years } from '@/lib/data';
import type { Song } from '@/lib/types';
import { asset, unique } from '@/lib/utils';
import { AudioLinks } from '@/components/PlatformButton';
import { Tag } from '@/components/Section';

type Scale = 'all' | 'group' | 'unit' | 'solo' | 'persona';

const scaleOptions: { value: Scale; label: string }[] = [
  { value: 'all', label: 'Everything' },
  { value: 'group', label: 'OT13' },
  { value: 'unit', label: 'Unit' },
  { value: 'solo', label: 'Solo' },
  { value: 'persona', label: 'Pi Cheolin' },
];

function scaleOf(song: Song): Scale {
  if (song.persona === 'Pi Cheolin') return 'persona';
  if (song.memberIds.length === 1) return 'solo';
  if (song.memberIds.length >= 13) return 'group';
  return 'unit';
}

export function MusicExplorer({ initialPersona = false }: { initialPersona?: boolean }) {
  const [scale, setScale] = useState<Scale>(initialPersona ? 'persona' : 'all');
  const [year, setYear] = useState('all');
  const [unit, setUnit] = useState('all');
  const [member, setMember] = useState('all');
  const [album, setAlbum] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('newest');
  const [visible, setVisible] = useState(16);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = songs.filter((song) => {
      if (scale !== 'all' && scaleOf(song) !== scale) return false;
      if (year !== 'all' && String(song.year) !== year) return false;
      if (unit !== 'all' && !song.unitIds.includes(unit)) return false;
      if (member !== 'all' && !song.memberIds.includes(member)) return false;
      if (album !== 'all' && song.albumId !== album) return false;
      if (q) {
        const haystack = [song.title, song.albumTitle, song.persona, ...song.tags, ...song.memberIds.map((id) => memberMap.get(id)?.stageName ?? '')].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    return list.sort((a, b) => {
      if (sort === 'oldest') return a.releaseDate.localeCompare(b.releaseDate);
      if (sort === 'title') return a.title.localeCompare(b.title);
      return b.releaseDate.localeCompare(a.releaseDate);
    });
  }, [scale, year, unit, member, album, query, sort]);

  const hasFilters = scale !== 'all' || year !== 'all' || unit !== 'all' || member !== 'all' || album !== 'all' || query !== '';
  const clear = () => {
    setScale('all'); setYear('all'); setUnit('all'); setMember('all'); setAlbum('all'); setQuery(''); setVisible(16);
  };
  const resetAndSet = (fn: () => void) => {
    setVisible(16);
    fn();
  };
  const personaCount = songs.filter((song) => song.persona === 'Pi Cheolin').length;

  return (
    <div id="explorer" className="scroll-mt-24">
      <div className="border border-line bg-cream/60">
        <div className="flex flex-wrap items-center gap-2 border-b border-line p-3 md:p-4">
          <div className="relative min-w-0 flex-1">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => { setQuery(event.target.value); setVisible(16); }}
              placeholder="Search song, album, member, tag…"
              aria-label="Search music"
              className="h-10 w-full border border-line bg-paper pl-9 pr-3 text-[11px] text-ink outline-none placeholder:text-muted/60 focus:border-ink/40"
            />
          </div>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort songs" className="h-10 border border-line bg-paper px-3 text-[10px] text-ink outline-none">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title A–Z</option>
          </select>
          <button type="button" onClick={() => setOpen((value) => !value)} className="inline-flex h-10 items-center gap-2 border border-line bg-paper px-3 text-[9px] font-semibold uppercase tracking-[0.12em] md:hidden">
            <SlidersHorizontal size={12} /> Filters
          </button>
        </div>

        <div className={`${open ? 'block' : 'hidden'} border-b border-line p-3 md:block md:p-4`}>
          <div className="flex flex-wrap items-center gap-1.5">
            {scaleOptions.map((option) => {
              const count = option.value === 'all' ? songs.length : songs.filter((song) => scaleOf(song) === option.value).length;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => resetAndSet(() => setScale(option.value))}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] transition-colors ${scale === option.value ? 'bg-ink text-cream' : 'border border-line bg-paper text-muted hover:border-ink/30 hover:text-ink'}`}
                >
                  {option.label}
                  <span className={`mono text-[7px] ${scale === option.value ? 'text-cream/50' : 'text-muted/50'}`}>{count}</span>
                </button>
              );
            })}
            {scale === 'persona' && (
              <span className="mono border border-[#C7A15B]/40 bg-[#C7A15B]/10 px-2 py-1 text-[7px] uppercase tracking-[0.1em] text-[#8A6A2E]">
                {personaCount} persona records
              </span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
            <label className="block">
              <span className="mono mb-1 block text-[7px] uppercase tracking-[0.12em] text-muted">Year</span>
              <select value={year} onChange={(event) => resetAndSet(() => setYear(event.target.value))} className="h-9 w-full border border-line bg-paper px-2 text-[10px] outline-none">
                <option value="all">All years</option>
                {years.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mono mb-1 block text-[7px] uppercase tracking-[0.12em] text-muted">Unit</span>
              <select value={unit} onChange={(event) => resetAndSet(() => setUnit(event.target.value))} className="h-9 w-full border border-line bg-paper px-2 text-[10px] outline-none">
                <option value="all">All units</option>
                {units.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mono mb-1 block text-[7px] uppercase tracking-[0.12em] text-muted">Member</span>
              <select value={member} onChange={(event) => resetAndSet(() => setMember(event.target.value))} className="h-9 w-full border border-line bg-paper px-2 text-[10px] outline-none">
                <option value="all">All members</option>
                {members.map((item) => <option key={item.id} value={item.id}>{item.stageName}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mono mb-1 block text-[7px] uppercase tracking-[0.12em] text-muted">Album</span>
              <select value={album} onChange={(event) => resetAndSet(() => setAlbum(event.target.value))} className="h-9 w-full border border-line bg-paper px-2 text-[10px] outline-none">
                <option value="all">All releases</option>
                {albums.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mono text-[8px] text-muted">{filtered.length} RESULTS</span>
              {hasFilters && (
                <button type="button" onClick={clear} className="inline-flex items-center gap-1 text-[8px] font-semibold uppercase tracking-[0.1em] text-ink/50 hover:text-ink">
                  <X size={10} /> Clear all
                </button>
              )}
            </div>
            <div className="flex gap-1.5">
              <button type="button" onClick={() => resetAndSet(() => setScale('persona'))} className="mono text-[7px] text-[#8A6A2E] underline decoration-[#C7A15B]/40 underline-offset-2">PI CHEOLIN</button>
              <button type="button" onClick={() => resetAndSet(() => setScale('group'))} className="mono text-[7px] text-muted underline decoration-line underline-offset-2">OT13</button>
              <button type="button" onClick={() => resetAndSet(() => setScale('unit'))} className="mono text-[7px] text-muted underline decoration-line underline-offset-2">UNIT CUTS</button>
            </div>
          </div>
        </div>

        <div>
          {filtered.slice(0, visible).map((song, i) => {
            const songAlbum = albumMap.get(song.albumId);
            return (
              <div key={song.id} className="group grid grid-cols-[52px_1fr] items-start gap-3 border-b border-line px-3 py-3 last:border-b-0 hover:bg-paper/70 md:grid-cols-[52px_1fr_auto] md:items-center md:px-4">
                <div className="relative aspect-square overflow-hidden bg-ink/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(song.cover)} alt={song.albumTitle} loading="lazy" className="h-full w-full object-cover" />
                  <span className="mono absolute left-1 top-1 bg-ink/60 px-1 py-0.5 text-[6px] text-cream">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <p className="text-[12.5px] font-semibold leading-tight">{song.title}</p>
                    {song.persona && (
                      <Link href="/members/dino/#pi-cheolin" className="mono border border-[#C7A15B]/40 px-1 py-0.5 text-[6px] uppercase tracking-[0.08em] text-[#8A6A2E] hover:bg-[#C7A15B]/10">
                        PI CHEOLIN
                      </Link>
                    )}
                    {song.isTitle && <span className="mono text-[7px] uppercase tracking-[0.08em] text-rose-500">Title</span>}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] text-muted">
                    {songAlbum ? (
                      <Link href={`/music/#${songAlbum.id}`} className="hover:text-ink hover:underline underline-offset-2">{song.albumTitle}</Link>
                    ) : (
                      <span>{song.albumTitle}</span>
                    )}
                    <span>·</span>
                    <span>{song.year}</span>
                    {song.duration && <><span>·</span><span>{song.duration}</span></>}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1">
                    {song.memberIds.length >= 13 ? (
                      <Link href="/units/" className="mono text-[7px] text-muted hover:text-ink">OT13</Link>
                    ) : song.memberIds.slice(0, 4).map((id) => (
                      <Link key={id} href={`/members/${id}/`} className="mono text-[7px] text-muted hover:text-ink">{memberMap.get(id)?.stageName}</Link>
                    ))}
                    {song.unitIds.slice(0, 2).map((id) => (
                      <Link key={id} href={`/units/${id}/`} className="mono border border-line px-1 py-0.5 text-[6px] text-muted hover:border-ink/25">{unitMap.get(id)?.name}</Link>
                    ))}
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-between gap-2 md:col-span-1 md:justify-end">
                  <AudioLinks appleMusic={song.appleMusicUrl} spotify={song.spotifyUrl} size="xs" />
                  <Link href={`/music/#${song.albumId}`} aria-label={`Album ${song.albumTitle}`} className="text-muted/50 hover:text-ink">
                    <ArrowUpRight size={12} />
                  </Link>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="p-10 text-center">
              <p className="display text-[2rem] text-muted">No record found.</p>
              <button type="button" onClick={clear} className="mt-3 mono border border-line px-3 py-2 text-[8px] uppercase tracking-[0.12em] hover:border-ink/30">Clear filters</button>
            </div>
          )}
        </div>
        {visible < filtered.length && (
          <div className="border-t border-line p-3 text-center">
            <button type="button" onClick={() => setVisible((value) => value + 16)} className="mono border border-line bg-paper px-4 py-2 text-[8px] uppercase tracking-[0.12em] text-muted hover:border-ink/30 hover:text-ink">
              Load 16 more · {filtered.length - visible} remaining
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function AlbumShelf() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {[...albums].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate)).map((album) => (
        <div key={album.id} id={album.id} className="group scroll-mt-28">
          <div className="relative aspect-square overflow-hidden border border-line bg-ink/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(album.cover)} alt={`${album.title} cover`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
            <span className="absolute left-1.5 top-1.5 mono bg-cream/85 px-1 py-0.5 text-[6px] text-ink">{album.year}</span>
          </div>
          <p className="mt-2 truncate text-[10px] font-semibold leading-tight">{album.title}</p>
          <p className="mt-0.5 mono text-[7px] uppercase tracking-[0.08em] text-muted">{album.artist}</p>
        </div>
      ))}
    </div>
  );
}

export function MusicStats() {
  const total = songs.length;
  return (
    <div className="flex flex-wrap gap-2">
      <Tag>{total} indexed tracks</Tag>
      <Tag>{albums.length} releases</Tag>
      <Tag>{songs.filter((song) => song.persona === 'Pi Cheolin').length} Pi Cheolin</Tag>
    </div>
  );
}
