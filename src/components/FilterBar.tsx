'use client';

import { ChevronDown, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
  accent?: string;
}

export interface FilterGroup {
  key: string;
  label: string;
  options: FilterOption[];
  hint?: string;
}

interface FilterBarProps {
  groups: FilterGroup[];
  selected: Record<string, string[]>;
  onToggle: (group: string, value: string) => void;
  onClear: () => void;
  query?: string;
  onQueryChange?: (value: string) => void;
  searchPlaceholder?: string;
  resultCount: number;
  resultLabel?: string;
  sort?: {
    value: string;
    onChange: (value: string) => void;
    options: Array<{ value: string; label: string }>;
  };
  children?: React.ReactNode;
  className?: string;
}

export function FilterBar({
  groups,
  selected,
  onToggle,
  onClear,
  query,
  onQueryChange,
  searchPlaceholder = 'Search this collection…',
  resultCount,
  resultLabel = 'records',
  sort,
  children,
  className,
}: FilterBarProps) {
  const [expanded, setExpanded] = useState(false);
  const activeCount = Object.values(selected).reduce((total, values) => total + values.length, 0);

  return (
    <div className={cn('border border-line bg-cream/70 backdrop-blur-sm', className)}>
      <div className="flex flex-col gap-3 border-b border-line/80 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <SlidersHorizontal size={13} className="shrink-0 text-muted" />
          <span className="eyebrow shrink-0">Filter</span>
          {onQueryChange && (
            <label className="relative flex min-w-0 flex-1 items-center">
              <Search size={12} className="absolute left-3 text-muted/70" />
              <input
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder={searchPlaceholder}
                className="h-9 w-full border border-line bg-paper/80 pl-8 pr-8 text-[11px] outline-none transition-colors placeholder:text-muted/60 focus:border-serenity-400"
              />
              {query && (
                <button type="button" onClick={() => onQueryChange('')} className="absolute right-2.5 text-muted hover:text-ink" aria-label="Clear search">
                  <X size={12} />
                </button>
              )}
            </label>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="mono whitespace-nowrap text-[8px] text-muted">
            <span className="text-ink">{String(resultCount).padStart(2, '0')}</span> {resultLabel}
          </span>
          {sort && (
            <label className="relative">
              <select
                value={sort.value}
                onChange={(event) => sort.onChange(event.target.value)}
                className="h-9 appearance-none border border-line bg-paper/80 pl-3 pr-8 text-[9px] font-semibold uppercase tracking-[0.1em] outline-none focus:border-serenity-400"
                aria-label="Sort results"
              >
                {sort.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={11} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted" />
            </label>
          )}
        </div>
      </div>

      <div className="px-4 py-4">
        <div className={cn('space-y-3', !expanded && 'max-h-[168px] overflow-hidden sm:max-h-none')}>
          {groups.map((group) => (
            <div key={group.key} className="flex flex-col gap-2 sm:flex-row sm:items-start">
              <div className="flex w-28 shrink-0 items-center gap-2 pt-1">
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">{group.label}</span>
                {selected[group.key]?.length > 0 && <span className="h-1 w-1 rounded-full bg-rose-400" />}
              </div>
              <div className="no-scrollbar flex flex-wrap gap-1.5">
                {group.options.map((option) => {
                  const active = selected[group.key]?.includes(option.value);
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => onToggle(group.key, option.value)}
                      aria-pressed={active}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[9px] font-medium tracking-[0.04em] transition-all duration-300',
                        active ? 'border-ink bg-ink text-cream' : 'border-line bg-paper/60 text-muted hover:border-ink/30 hover:text-ink',
                      )}
                    >
                      {option.accent && <span className="h-1.5 w-1.5 rounded-full" style={{ background: option.accent }} />}
                      {option.label}
                      {typeof option.count === 'number' && <span className={cn('mono text-[7px]', active ? 'text-cream/50' : 'text-muted/50')}>{option.count}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-3">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-muted hover:text-ink sm:hidden"
          >
            {expanded ? 'Hide filters' : 'More filters'}
            <ChevronDown size={11} className={cn('transition-transform', expanded && 'rotate-180')} />
          </button>
          <div className="flex items-center gap-3">
            {children}
            {activeCount > 0 && (
              <button type="button" onClick={onClear} className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-rose-500 hover:text-ink">
                <RotateCcw size={10} /> Clear {activeCount}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ActiveFilters({ groups, selected, onToggle }: { groups: FilterGroup[]; selected: Record<string, string[]>; onToggle: (group: string, value: string) => void }) {
  const active = groups.flatMap((group) =>
    (selected[group.key] ?? []).map((value) => ({
      group: group.key,
      value,
      label: group.options.find((option) => option.value === value)?.label ?? value,
    })),
  );
  if (active.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {active.map((item) => (
        <button
          key={`${item.group}-${item.value}`}
          type="button"
          onClick={() => onToggle(item.group, item.value)}
          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1.5 text-[8px] font-semibold uppercase tracking-[0.1em] text-cream"
        >
          {item.label}
          <X size={9} />
        </button>
      ))}
    </div>
  );
}

export function useMultiFilter(initial: Record<string, string[]> = {}) {
  const [selected, setSelected] = useState<Record<string, string[]>>(initial);
  const toggle = (group: string, value: string) => {
    setSelected((current) => {
      const values = current[group] ?? [];
      return {
        ...current,
        [group]: values.includes(value) ? values.filter((item) => item !== value) : [...values, value],
      };
    });
  };
  const clear = () => setSelected({});
  return { selected, toggle, clear, setSelected };
}
