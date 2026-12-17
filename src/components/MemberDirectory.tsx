'use client';

import { useMemo, useState } from 'react';
import type { Member, Unit } from '@/lib/types';
import { MemberCard } from '@/components/Cards';
import { FilterBar, useMultiFilter, type FilterGroup } from '@/components/FilterBar';
import { EmptyState } from '@/components/Section';

export function MemberDirectory({ members, units }: { members: Member[]; units: Unit[] }) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('debut');
  const { selected, toggle, clear } = useMultiFilter();

  const groups: FilterGroup[] = useMemo(
    () => [
      {
        key: 'unit',
        label: 'Unit',
        options: units.map((unit) => ({
          value: unit.id,
          label: unit.name,
          count: members.filter((member) => member.unitIds.includes(unit.id)).length,
          accent: unit.accent,
        })),
      },
      {
        key: 'line',
        label: 'Position',
        options: ['Hip-Hop', 'Vocal', 'Performance']
          .map((line) => ({
            value: line.toLowerCase(),
            label: line,
            count: members.filter((member) => member.position.toLowerCase().includes(line.toLowerCase())).length,
          })),
      },
      {
        key: 'special',
        label: 'Special',
        options: [
          { value: 'persona', label: 'Pi Cheolin', count: members.filter((member) => member.persona).length },
          { value: 'leader', label: 'Leaders', count: members.filter((member) => member.unitIds.includes('leaders')).length },
          { value: 'maknae', label: 'Maknae line', count: 3 },
        ],
      },
    ],
    [members, units],
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const selectedUnits = selected.unit ?? [];
    const selectedLines = selected.line ?? [];
    const selectedSpecial = selected.special ?? [];

    return members
      .filter((member) => {
        if (normalized && !`${member.stageName} ${member.koreanName} ${member.realName} ${member.position} ${member.tagline}`.toLowerCase().includes(normalized)) return false;
        if (selectedUnits.length && !member.unitIds.some((id) => selectedUnits.includes(id))) return false;
        if (selectedLines.length && !selectedLines.some((line) => member.position.toLowerCase().includes(line))) return false;
        if (selectedSpecial.includes('persona') && !member.persona) return false;
        if (selectedSpecial.includes('leader') && !member.unitIds.includes('leaders')) return false;
        if (selectedSpecial.includes('maknae')) {
          const year = Number(member.birthday.slice(0, 4));
          if (year < 1997) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === 'name') return a.stageName.localeCompare(b.stageName);
        if (sort === 'birthday') return a.birthday.localeCompare(b.birthday);
        return members.indexOf(a) - members.indexOf(b);
      });
  }, [members, query, selected, sort]);

  return (
    <div>
      <FilterBar
        groups={groups}
        selected={selected}
        onToggle={toggle}
        onClear={clear}
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search by name, position, nickname…"
        resultCount={filtered.length}
        resultLabel="members"
        sort={{
          value: sort,
          onChange: setSort,
          options: [
            { value: 'debut', label: 'Debut order' },
            { value: 'name', label: 'A → Z' },
            { value: 'birthday', label: 'Birthday' },
          ],
        }}
      />
      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState title="No member found" description="Try clearing a filter or searching for a stage name." q={query} />
        </div>
      ) : (
        <div className="member-grid mt-6">
          {filtered.map((member, index) => (
            <MemberCard key={member.id} member={member} index={index + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
