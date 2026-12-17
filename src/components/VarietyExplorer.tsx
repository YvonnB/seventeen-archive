'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { memberMap, members, variety, years } from '@/lib/data';
import { VideoLinks } from '@/components/PlatformButton';

const categories = Array.from(new Set(variety.map((item) => item.category)));
const themes = ['TTT', 'Logic Night', 'Don’t Lie', 'Travel', 'External', 'Early years'];

export function VarietyExplorer() {
  const [category, setCategory] = useState('all');
  const [year, setYear] = useState('all');
  const [theme, setTheme] = useState('all');
  const [member, setMember] = useState('all');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return variety.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (year !== 'all' && String(item.year) !== year) return false;
      if (theme !== 'all' && !item.tags.some((tag) => tag.toLowerCase().includes(theme.toLowerCase()))) return false;
      if (member !== 'all' && !item.memberIds.includes(member)) return false;
      if (q && !`${item.title} ${item.description} ${item.tags.join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [category, year, theme, member, query]);

  const clear = () => { setCategory('all'); setYear('all'); setTheme('all'); setMember('all'); setQuery(''); };
  const hasFilters = category !== 'all' || year !== 'all' || theme !== 'all' || member !== 'all' || query !== '';

  return (
    <div>
      <div className="border border-line bg-cream/60">
        <div className="flex flex-wrap items-center gap-2 border-b border-line p-3 md:p-4">
          <div className="relative min-w-0 flex-1">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search show, theme, member…" aria-label="Search variety" className="h-10 w-full border border-line bg-paper pl-9 pr-3 text-[11px] outline-none placeholder:text-muted/60 focus:border-ink/40" />
          </div>
          <button type="button" onClick={() => setOpen((value) => !value)} className="inline-flex h-10 items-center gap-2 border border-line bg-paper px-3 text-[9px] font-semibold uppercase tracking-[0.12em] md:hidden">
            <SlidersHorizontal size={12} /> Filters
          </button>
        </div>
        <div className={`${open ? 'block' : 'hidden'} p-3 md:block md:p-4`}>
          <div className="flex flex-wrap gap-1.5">
            {['all', ...categories].map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} className={`px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${category === item ? 'bg-ink text-cream' : 'border border-line bg-paper text-muted hover:text-ink'}`}>
                {item === 'all' ? 'All shows' : item}
                <span className={`ml-1.5 mono text-[7px] ${category === item ? 'text-cream/50' : 'text-muted/50'}`}>{item === 'all' ? variety.length : variety.filter((entry) => entry.category === item).length}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {['all', ...themes].map((item) => (
              <button key={item} type="button" onClick={() => setTheme(item)} className={`mono px-2 py-1 text-[7px] uppercase tracking-[0.1em] ${theme === item ? 'border border-ink bg-ink text-cream' : 'border border-line text-muted hover:border-ink/30'}`}>
                {item === 'all' ? 'All themes' : item}
              </button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <label>
              <span className="mono mb-1 block text-[7px] uppercase tracking-[0.12em] text-muted">Year</span>
              <select value={year} onChange={(event) => setYear(event.target.value)} className="h-9 w-full border border-line bg-paper px-2 text-[10px]">
                <option value="all">All years</option>
                {years.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label>
              <span className="mono mb-1 block text-[7px] uppercase tracking-[0.12em] text-muted">Member</span>
              <select value={member} onChange={(event) => setMember(event.target.value)} className="h-9 w-full border border-line bg-paper px-2 text-[10px]">
                <option value="all">All members</option>
                {members.map((item) => <option key={item.id} value={item.id}>{item.stageName}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="mono text-[8px] text-muted">{filtered.length} SHOWS</span>
            {hasFilters && <button type="button" onClick={clear} className="inline-flex items-center gap-1 text-[8px] font-semibold uppercase tracking-[0.1em] text-muted hover:text-ink"><X size={10} /> Clear</button>}
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {filtered.map((item, i) => (
          <article key={item.id} className="group relative overflow-hidden border border-line bg-cream/70">
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full opacity-20 blur-2xl" style={{ background: item.accent }} />
            <div className="relative flex items-start gap-4 p-4 md:p-5">
              <div className="w-[54px] shrink-0 border-r border-line pr-3 text-right">
                <p className="mono text-[7px] text-muted">{String(i + 1).padStart(2, '0')}</p>
                <p className="display mt-0.5 text-[1.45rem] leading-none">{item.year}</p>
                <p className="mono mt-1 text-[6px] uppercase tracking-[0.08em] text-muted">{item.season}</p>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mono text-[7px] uppercase tracking-[0.12em]" style={{ color: item.accent }}>{item.category}</span>
                  {item.featured && <span className="mono bg-ink px-1 py-0.5 text-[6px] uppercase text-cream">Featured</span>}
                </div>
                <h3 className="mt-1 text-[15px] font-semibold leading-snug">{item.title}</h3>
                <p className="mt-1.5 line-clamp-3 text-[10.5px] leading-[1.7] text-muted">{item.description}</p>
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {item.tags.slice(0, 4).map((tag) => (
                    <button key={tag} type="button" onClick={() => setTheme(tag)} className="mono border border-line px-1.5 py-0.5 text-[6px] uppercase tracking-[0.06em] text-muted hover:border-ink/25 hover:text-ink">{tag}</button>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {item.memberIds.length < 5 ? item.memberIds.map((id) => (
                      <Link key={id} href={`/members/${id}/`} className="mono text-[6px] text-muted hover:text-ink">{memberMap.get(id)?.stageName}</Link>
                    )) : <span className="mono text-[6px] text-muted">OT13</span>}
                  </div>
                  <VideoLinks youtube={item.youtubeUrl} bilibili={item.bilibiliUrl} size="xs" />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <p className="mt-8 text-center text-[12px] text-muted">No show found. Clear a filter and try again.</p>}
    </div>
  );
}
