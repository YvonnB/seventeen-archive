'use client';

import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { members, units, videos, years } from '@/lib/data';
import { FilterBar } from '@/components/FilterBar';
import { ResourceCard } from '@/components/ResourceCard';
import { VideoLinks } from '@/components/PlatformButton';
import { asset } from '@/lib/utils';

const types = uniqueTypes(videos.map((video) => video.type));

function uniqueTypes(values: string[]) {
  return Array.from(new Set(values));
}

export function VideoExplorer() {
  const [type, setType] = useState('all');
  const [year, setYear] = useState('all');
  const [unit, setUnit] = useState('all');
  const [member, setMember] = useState('all');
  const [query, setQuery] = useState('');
  const [persona, setPersona] = useState(false);
  const [sort, setSort] = useState('newest');
  const [visible, setVisible] = useState(12);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = videos.filter((video) => {
      if (type !== 'all' && video.type !== type) return false;
      if (year !== 'all' && String(video.year) !== year) return false;
      if (unit !== 'all' && !video.unitIds.includes(unit)) return false;
      if (member !== 'all' && !video.memberIds.includes(member)) return false;
      if (persona && !isPersona(video)) return false;
      if (q && !`${video.title} ${video.subtitle} ${video.tags.join(' ')} ${video.description}`.toLowerCase().includes(q)) return false;
      return true;
    });
    return list.sort((a, b) => {
      if (sort === 'oldest') return a.date.localeCompare(b.date);
      if (sort === 'title') return a.title.localeCompare(b.title);
      return b.date.localeCompare(a.date);
    });
  }, [type, year, unit, member, query, persona, sort]);

  const clear = () => {
    setType('all'); setYear('all'); setUnit('all'); setMember('all'); setQuery(''); setPersona(false); setVisible(12);
  };
  const set = (fn: () => void) => { setVisible(12); fn(); };

  return (
    <div>
      <div className="border border-line bg-cream/60">
        <div className="flex flex-wrap items-center gap-2 border-b border-line p-3 md:p-4">
          <div className="relative min-w-0 flex-1">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input value={query} onChange={(event) => set(() => setQuery(event.target.value))} placeholder="Search stage, song, era…" aria-label="Search stages" className="h-10 w-full border border-line bg-paper pl-9 pr-3 text-[11px] outline-none placeholder:text-muted/60 focus:border-ink/40" />
          </div>
          <button type="button" onClick={() => set(() => setPersona((value) => !value))} className={`inline-flex h-10 items-center border px-3 text-[8px] font-semibold uppercase tracking-[0.1em] ${persona ? 'border-[#C7A15B] bg-[#C7A15B]/10 text-[#8A6A2E]' : 'border-line bg-paper text-muted'}`}>
            Pi Cheolin
          </button>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort videos" className="h-10 border border-line bg-paper px-3 text-[10px] outline-none">
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="title">Title A–Z</option>
          </select>
          <button type="button" onClick={() => setOpen((value) => !value)} className="inline-flex h-10 items-center gap-2 border border-line bg-paper px-3 text-[9px] font-semibold uppercase tracking-[0.12em] md:hidden">
            <SlidersHorizontal size={12} />
          </button>
        </div>

        <div className={`${open ? 'block' : 'hidden'} border-b border-line p-3 md:block md:p-4`}>
          <div className="flex flex-wrap gap-1.5">
            {['all', ...types].map((item) => (
              <button key={item} type="button" onClick={() => set(() => setType(item))} className={`px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${type === item ? 'bg-ink text-cream' : 'border border-line bg-paper text-muted hover:text-ink'}`}>
                {item === 'all' ? `All · ${videos.length}` : `${item} · ${videos.filter((video) => video.type === item).length}`}
              </button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-3">
            <label>
              <span className="mono mb-1 block text-[7px] uppercase tracking-[0.12em] text-muted">Year</span>
              <select value={year} onChange={(event) => set(() => setYear(event.target.value))} className="h-9 w-full border border-line bg-paper px-2 text-[10px]">
                <option value="all">All years</option>
                {years.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label>
              <span className="mono mb-1 block text-[7px] uppercase tracking-[0.12em] text-muted">Unit</span>
              <select value={unit} onChange={(event) => set(() => setUnit(event.target.value))} className="h-9 w-full border border-line bg-paper px-2 text-[10px]">
                <option value="all">All units</option>
                {units.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>
            <label>
              <span className="mono mb-1 block text-[7px] uppercase tracking-[0.12em] text-muted">Member</span>
              <select value={member} onChange={(event) => set(() => setMember(event.target.value))} className="h-9 w-full border border-line bg-paper px-2 text-[10px]">
                <option value="all">All members</option>
                {members.map((item) => <option key={item.id} value={item.id}>{item.stageName}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="mono text-[8px] text-muted">{filtered.length} RESULTS</span>
            {(query || type !== 'all' || year !== 'all' || unit !== 'all' || member !== 'all' || persona) && (
              <button type="button" onClick={clear} className="inline-flex items-center gap-1 text-[8px] font-semibold uppercase tracking-[0.1em] text-muted hover:text-ink"><X size={10} /> Clear</button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, visible).map((video, i) => (
          <div key={video.id}>
            <ResourceCard
              index={i + 1}
              kind={video.type}
              title={video.title}
              subtitle={video.subtitle}
              description={video.description}
              image={asset(video.cover)}
              accent={video.accent}
              meta={`${video.year} · ${video.duration}`}
              tags={video.tags}
              actions={<VideoLinks youtube={video.youtubeUrl} bilibili={video.bilibiliUrl} size="xs" />}
              ratio="wide"
              imageFit="cover"
            />
            {isPersona(video) && (
              <p className="mt-1.5 mono text-[7px] uppercase tracking-[0.1em] text-[#8A6A2E]">PI CHEOLIN · PERSONA CUT</p>
            )}
          </div>
        ))}
      </div>
      {filtered.length === 0 && <p className="mt-8 text-center text-[12px] text-muted">No stage matches. Clear a filter and try again.</p>}
      {visible < filtered.length && (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setVisible((value) => value + 12)} className="mono border border-line bg-paper px-5 py-2.5 text-[8px] uppercase tracking-[0.12em] hover:border-ink/30">Load more · {filtered.length - visible} remaining</button>
        </div>
      )}
    </div>
  );
}

function isPersona(video: (typeof videos)[number]) {
  return video.memberIds.length === 1 || video.tags.includes('pi-cheolin');
}
