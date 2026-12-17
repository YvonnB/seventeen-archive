import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  href,
  linkLabel,
  align = 'left',
  tone = 'light',
  className,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  href?: string;
  linkLabel?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', align === 'center' && 'text-center md:flex-col md:items-center', className)}>
      <div className={cn('max-w-[780px]', align === 'center' && 'mx-auto')}>
        <div className={cn('flex items-center gap-3', align === 'center' && 'justify-center')}>
          {index && <span className={cn('mono', tone === 'dark' ? 'text-cream/45' : 'text-muted')}>{index}</span>}
          <span className={cn('h-px w-8', tone === 'dark' ? 'bg-cream/25' : 'bg-ink/25')} />
          <span className={cn('eyebrow', tone === 'dark' && 'text-cream/55')}>{eyebrow}</span>
        </div>
        <h2 className={cn('display mt-4 text-balance text-[clamp(2.3rem,4.4vw,4.6rem)]', tone === 'dark' ? 'text-cream' : 'text-ink')}>{title}</h2>
        {description && (
          <p className={cn('mt-4 max-w-[560px] text-[12.5px] leading-[1.8]', tone === 'dark' ? 'text-cream/60' : 'text-muted', align === 'center' && 'mx-auto')}>
            {description}
          </p>
        )}
      </div>
      {href && linkLabel && (
        <Link
          href={href}
          className={cn(
            'group inline-flex shrink-0 items-center gap-2 border-b pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors',
            tone === 'dark' ? 'border-cream/25 text-cream/70 hover:text-cream' : 'border-line text-muted hover:border-ink hover:text-ink',
          )}
        >
          {linkLabel}
          <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  italic,
  description,
  meta,
  children,
  tone = 'light',
  compact = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  italic?: string;
  description?: string;
  meta?: Array<{ label: string; value: string }> | React.ReactNode;
  children?: React.ReactNode;
  tone?: 'light' | 'dark';
  compact?: boolean;
}) {
  return (
    <section className={cn('relative overflow-hidden border-b border-line', tone === 'dark' ? 'ink-panel' : 'bg-cream/40', compact ? 'pt-[112px]' : 'pt-[132px]')}>
      <div className="absolute inset-0 pointer-events-none">
        <div className={cn('absolute -right-32 -top-32 h-[460px] w-[460px] rounded-full blur-3xl', tone === 'dark' ? 'bg-serenity/10' : 'bg-rose-100/70')} />
        <div className={cn('absolute -left-20 bottom-0 h-[300px] w-[300px] rounded-full blur-3xl', tone === 'dark' ? 'bg-rose-300/10' : 'bg-serenity-100/70')} />
      </div>
      <div className="page-shell relative pb-12 pt-10 md:pb-16 md:pt-14">
        <div className="flex items-center gap-3">
          <span className={cn('mono', tone === 'dark' ? 'text-cream/40' : 'text-muted')}>{eyebrow}</span>
          <span className={cn('h-px flex-1 max-w-[80px]', tone === 'dark' ? 'bg-cream/20' : 'bg-line')} />
        </div>
        <h1 className={cn('display mt-6 max-w-[1100px] text-balance text-[clamp(3.2rem,8vw,8.4rem)]', tone === 'dark' ? 'text-cream' : 'text-ink')}>
          {title} {italic && <em className={tone === 'dark' ? 'text-rose-200' : 'text-rose-500'}>{italic}</em>}
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[560px]">
            {description && <p className={cn('text-[13px] leading-[1.85]', tone === 'dark' ? 'text-cream/60' : 'text-muted')}>{description}</p>}
            {children}
          </div>
          {meta && (Array.isArray(meta) ? (
            meta.length > 0 && (
              <dl className={cn('grid shrink-0 grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-4 md:grid-cols-2', tone === 'dark' ? 'text-cream' : 'text-ink')}>
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt className={cn('mono text-[8px]', tone === 'dark' ? 'text-cream/40' : 'text-muted')}>{item.label}</dt>
                    <dd className="mt-1 text-[12px] font-semibold tracking-wide">{item.value}</dd>
                  </div>
                ))}
              </dl>
            )
          ) : (
            <div className="shrink-0">{meta}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LinkArrow({ href, children, className, external = false }: { href: string; children: React.ReactNode; className?: string; external?: boolean }) {
  const classes = cn('group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink', className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <ArrowUpRight size={12} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
      <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function StatStrip({ stats, tone = 'light' }: { stats: Array<{ value: string | number; label: string; note?: string }>; tone?: 'light' | 'dark' }) {
  return (
    <dl className={cn('grid grid-cols-2 divide-x divide-y border sm:grid-cols-4 sm:divide-y-0', tone === 'dark' ? 'divide-cream/15 border-cream/15' : 'divide-line border-line')}>
      {stats.map((stat) => (
        <div key={stat.label} className="px-5 py-6">
          <dd className={cn('display text-[clamp(2rem,4vw,3.4rem)] leading-none', tone === 'dark' ? 'text-cream' : 'text-ink')}>{stat.value}</dd>
          <dt className={cn('mt-2 text-[9px] font-semibold uppercase tracking-[0.16em]', tone === 'dark' ? 'text-cream/50' : 'text-muted')}>{stat.label}</dt>
          {stat.note && <p className={cn('mt-1 text-[10px]', tone === 'dark' ? 'text-cream/30' : 'text-muted/70')}>{stat.note}</p>}
        </div>
      ))}
    </dl>
  );
}

export function Tag({ children, tone = 'light', className }: { children: React.ReactNode; tone?: 'light' | 'dark'; className?: string }) {
  return <span className={cn('chip', tone === 'dark' && 'chip-dark', className)}>{children}</span>;
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn('rule', className)} />;
}

export function EmptyState({ title, description, q }: { title: string; description: string; q?: string }) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-line bg-cream/50 px-6 py-24 text-center">
      <span className="display text-5xl italic text-muted/60">∅</span>
      <h3 className="display mt-4 text-3xl">{title}</h3>
      <p className="mt-2 max-w-sm text-xs leading-relaxed text-muted">{description}{q ? ` Query: “${q}”.` : ''}</p>
    </div>
  );
}
