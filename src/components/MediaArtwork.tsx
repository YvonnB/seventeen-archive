import { cn } from '@/lib/utils';

const PALETTES = [
  ['#F7CAC9', '#92A8D1'],
  ['#EAD9C4', '#B9C9BA'],
  ['#D9CBE4', '#F2D8A3'],
  ['#CFDAEA', '#F0AAA8'],
  ['#E7D9C8', '#A39182'],
  ['#B3C5DE', '#E3AD70'],
];

export function MediaArtwork({
  src,
  alt,
  accent = '#F7CAC9',
  secondary = '#92A8D1',
  label,
  index,
  className,
  imageClassName,
  ratio = 'portrait',
  priority = false,
}: {
  src?: string | null;
  alt: string;
  accent?: string;
  secondary?: string;
  label?: string;
  index?: string | number;
  className?: string;
  imageClassName?: string;
  ratio?: 'portrait' | 'square' | 'landscape' | 'wide' | 'fill';
  priority?: boolean;
}) {
  const ratioClass = {
    portrait: 'aspect-[4/5]',
    square: 'aspect-square',
    landscape: 'aspect-[4/3]',
    wide: 'aspect-[16/9]',
    fill: 'h-full w-full',
  }[ratio];

  return (
    <div
      className={cn('relative overflow-hidden bg-[#E8E2D8]', ratioClass, className)}
      style={{ background: `linear-gradient(140deg, ${accent}55, #f3eee6 52%, ${secondary}55)` }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          className={cn('h-full w-full object-cover transition-transform duration-[900ms] ease-silk group-hover:scale-[1.035]', imageClassName)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between p-5">
          <div className="flex items-start justify-between">
            <span className="mono text-[8px] text-ink/45">{index ?? 'SVT'}</span>
            <span className="h-2 w-2 rounded-full" style={{ background: accent }} />
          </div>
          <div className="flex items-end justify-between gap-3">
            <span className="display max-w-[90%] text-[clamp(2rem,4.5vw,4.8rem)] leading-[0.82] text-ink/70">{label ?? alt}</span>
            <span className="mono shrink-0 text-[8px] text-ink/35">ARCHIVE</span>
          </div>
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/35" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full border border-white/30" />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/[0.04]" />
    </div>
  );
}

export function ColorWash({ color, className }: { color: string; className?: string }) {
  return <div className={cn('pointer-events-none absolute inset-0 opacity-40 mix-blend-multiply', className)} style={{ background: `radial-gradient(80% 80% at 20% 10%, ${color}, transparent 70%)` }} />;
}

export function ArtFrame({ children, className, caption }: { children: React.ReactNode; className?: string; caption?: string }) {
  return (
    <figure className={cn('group', className)}>
      <div className="relative border border-line bg-cream p-2.5 shadow-soft">
        {children}
        <span className="pointer-events-none absolute left-4 top-4 z-10 h-6 w-6 border-l border-t border-white/40" />
        <span className="pointer-events-none absolute bottom-4 right-4 z-10 h-6 w-6 border-b border-r border-white/40" />
      </div>
      {caption && <figcaption className="mono mt-2 text-[8px] text-muted">{caption}</figcaption>}
    </figure>
  );
}

export function PaletteDots({ colors, className }: { colors: string[]; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      {colors.map((color) => (
        <span key={color} className="h-2.5 w-2.5 rounded-full border border-white/60" style={{ background: color }} />
      ))}
    </span>
  );
}

export function getPalette(index: number) {
  return PALETTES[index % PALETTES.length];
}
