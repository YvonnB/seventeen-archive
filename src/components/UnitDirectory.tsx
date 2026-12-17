'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { unitTypeLabels, units } from '@/lib/data';
import type { UnitType } from '@/lib/types';
import { FilterBar, useMultiFilter } from '@/components/FilterBar';
import { UnitCard } from '@/components/Cards';
import { asset } from '@/lib/utils';

const typeOptions: { value: UnitType | 'all'; label: string; count: number }[] = [
  { value: 'all', label: 'All units', count: units.length },
  { value: 'fixed', label: 'Fixed teams', count: units.filter((u) => u.type === 'fixed').length },
  { value: 'special', label: 'Special', count: units.filter((u) => u.type === 'special').length },
  { value: 'project', label: 'Project pairs', count: units.filter((u) => u.type === 'project').length },
];

export function UnitDirectory() {
  const { selected, toggle, clear } = useMultiFilter();
  const [sort, setSort] = useState('debut');
  const type = selected.type?.[0] ?? 'all';

  const filtered = useMemo(() => {
    const list = units.filter((unit) => type === 'all' || unit.type === type);
    return [...list].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'members') return b.memberIds.length - a.memberIds.length;
      return Number(a.debut) - Number(b.debut);
    });
  }, [type, sort]);

  return (
    <section className="page-shell py-10">
      <FilterBar
        resultCount={filtered.length}
        resultLabel="formations"
        groups={[
          {
            key: 'type',
            label: 'Formation',
            options: typeOptions
              .filter((option) => option.value !== 'all')
              .map((option) => ({ value: option.value, label: option.label, count: option.count })),
          },
        ]}
        selected={selected}
        onToggle={toggle}
        onClear={clear}
        sort={{ value: sort, onChange: setSort, options: [
          { value: 'debut', label: 'Earliest formation' },
          { value: 'name', label: 'Name A–Z' },
          { value: 'members', label: 'Largest line-up' },
        ] }}
      />
      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          { label: 'BSS', href: '/units/bss/' },
          { label: 'JxJ', href: '/units/jxj/' },
          { label: 'DxS', href: '/units/dks/' },
          { label: 'SVT Leaders', href: '/units/leaders/' },
        ].map((chip) => (
          <Link key={chip.href} href={chip.href} className="mono border border-line px-2.5 py-1.5 text-[8px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-ink/30 hover:text-ink">
            {chip.label}
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((unit, index) => (
          <UnitCard key={unit.id} unit={unit} index={index} />
        ))}
      </div>

      <div className="mt-16 border-t border-line pt-8">
        <p className="mono text-[8px] text-muted">UNIT SYSTEM NOTE</p>
        <div className="mt-3 grid gap-6 md:grid-cols-3">
          <p className="text-[11px] leading-[1.9] text-muted">
            The three fixed teams — Hip-Hop, Vocal and Performance — have structured the group since debut. Every OT13 release can be read through these three lenses.
          </p>
          <p className="text-[11px] leading-[1.9] text-muted">
            Special and project units are ad-hoc configurations: SVT Leaders for direction, BSS for joy, and rotating pairs and trios for side stories.
          </p>
          <p className="text-[11px] leading-[1.9] text-muted">
            A work is filed only once. It appears here because its <span className="mono text-[9px]">unitIds</span> include this unit — not because it was duplicated.
          </p>
        </div>
      </div>
    </section>
  );
}

export function UnitTypeIndex() {
  return (
    <div className="flex flex-wrap gap-2">
      {(Object.keys(unitTypeLabels) as UnitType[]).map((type) => (
        <span key={type} className="mono border border-line px-2 py-1 text-[7px] uppercase tracking-[0.12em] text-muted">
          {unitTypeLabels[type]}
        </span>
      ))}
      <span className="mono border border-line px-2 py-1 text-[7px] uppercase tracking-[0.12em] text-muted">
        {units.length} formations
      </span>
    </div>
  );
}

export function UnitIndexVisual() {
  return (
    <div className="relative hidden h-full min-h-[280px] overflow-hidden border border-line md:block" style={{ background: 'linear-gradient(145deg,#EFE9E2,#DCE3EF)' }}>
      <div className="absolute inset-0 opacity-[0.5]" style={{ backgroundImage: 'linear-gradient(to right, rgba(26,25,29,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,25,29,0.08) 1px, transparent 1px)', backgroundSize: '44px 44px' }} />
      <div className="absolute inset-x-6 bottom-6 flex items-end gap-2">
        {['hiphop', 'vocal', 'performance'].map((id, i) => {
          const unit = units.find((u) => u.id === id)!;
          const member = unit.memberIds[0];
          return (
            <Link key={id} href={`/units/${id}/`} className="group relative overflow-hidden border border-white/40" style={{ flex: i === 1 ? 1.15 : 1 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`/images/members/${member}.webp`)} alt={unit.name} className="h-[170px] w-full object-cover object-[center_12%] grayscale-[35%] transition duration-500 group-hover:grayscale-0" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent p-2 pt-8 text-[8px] font-semibold uppercase tracking-[0.12em] text-cream">{unit.name}</span>
            </Link>
          );
        })}
      </div>
      <p className="absolute left-6 top-6 mono text-[8px] tracking-[0.2em] text-ink/40">THREE AXES · ONE TEAM</p>
    </div>
  );
}
