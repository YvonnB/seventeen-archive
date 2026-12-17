'use client';

import { useMemo, useState } from 'react';
import { CalendarDays, Crown, Gift, Lightbulb, Package, Shirt, Sparkles, Ticket } from 'lucide-react';
import { merch } from '@/lib/data';
import { ShopLinks } from '@/components/PlatformButton';
import { unique } from '@/lib/utils';

const icons: Record<string, typeof Gift> = {
  Lightstick: Lightbulb,
  'Season’s Greetings': CalendarDays,
  'Season\'s Greetings': CalendarDays,
  Birthday: Gift,
  Tour: Ticket,
  Caratland: Crown,
  Collaboration: Sparkles,
  Anniversary: Package,
};

const categories = unique(merch.map((item) => item.category));

export function MerchGallery() {
  const [category, setCategory] = useState('all');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sort, setSort] = useState('newest');

  const filtered = useMemo(() => {
    return merch
      .filter((item) => (category === 'all' || item.category === category) && (!featuredOnly || item.featured))
      .sort((a, b) => (sort === 'oldest' ? a.year - b.year : sort === 'title' ? a.title.localeCompare(b.title) : b.year - a.year));
  }, [category, featuredOnly, sort]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-line py-3">
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setCategory('all')} className={`px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${category === 'all' ? 'bg-ink text-cream' : 'border border-line text-muted hover:text-ink'}`}>
            All objects <span className="ml-1 mono text-[7px] opacity-50">{merch.length}</span>
          </button>
          {categories.map((item) => (
            <button key={item} type="button" onClick={() => setCategory(item)} className={`px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${category === item ? 'bg-ink text-cream' : 'border border-line text-muted hover:text-ink'}`}>
              {item} <span className="ml-1 mono text-[7px] opacity-50">{merch.filter((entry) => entry.category === item).length}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setFeaturedOnly((value) => !value)} className={`mono px-2 py-1 text-[7px] uppercase tracking-[0.1em] ${featuredOnly ? 'border border-ink bg-ink text-cream' : 'border border-line text-muted'}`}>Featured only</button>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort merch" className="h-8 border border-line bg-paper px-2 text-[9px]">
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="title">A–Z</option>
          </select>
        </div>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, index) => {
          const Icon = icons[item.category] ?? Package;
          const shade = item.accent || '#C9C1B6';
          return (
            <article key={item.id} className="group flex flex-col border border-line bg-cream/70">
              <div className="relative flex h-[190px] items-center justify-center overflow-hidden" style={{ background: `linear-gradient(150deg, ${shade}30, ${shade}0A 55%, #FCFAF6)` }}>
                <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(26,25,29,0.18) 1px, transparent 0)', backgroundSize: '18px 18px' }} />
                <span className="absolute left-3 top-3 mono text-[7px] text-ink/35">OBJ. {String(index + 1).padStart(2, '0')}</span>
                <Icon size={64} strokeWidth={1.05} style={{ color: shade }} className="relative transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg]" />
                <span className="absolute bottom-3 right-3 display text-[3.4rem] leading-none text-ink/[0.07]">{item.year}</span>
                {item.featured && <span className="absolute right-3 top-3 mono bg-ink px-1.5 py-0.5 text-[6px] uppercase tracking-[0.08em] text-cream">Featured</span>}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="mono text-[7px] uppercase tracking-[0.12em]" style={{ color: shade }}>{item.category}</span>
                  <span className="mono text-[7px] text-muted">{item.edition}</span>
                </div>
                <h3 className="mt-1.5 text-[14px] font-semibold leading-snug">{item.title}</h3>
                <p className="mt-1.5 flex-1 text-[10.5px] leading-[1.8] text-muted">{item.description}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {item.tags.slice(0, 3).map((tag) => <span key={tag} className="mono border border-line px-1.5 py-0.5 text-[6px] uppercase tracking-[0.06em] text-muted">{tag}</span>)}
                </div>
                <div className="mt-3 border-t border-line pt-3">
                  <ShopLinks shop={item.shopUrl} notice={item.noticeUrl} size="xs" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {filtered.length === 0 && <p className="mt-8 text-center text-[12px] text-muted">No objects in this category.</p>}
    </div>
  );
}
