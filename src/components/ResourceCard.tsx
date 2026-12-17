import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { asset, cn } from '@/lib/utils';
import { getPalette, MediaArtwork } from './MediaArtwork';
import { Tag } from './Section';

interface ResourceCardProps {
  index: string | number;
  kind: string;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string | null;
  imageAlt?: string;
  accent?: string;
  secondary?: string;
  meta?: string;
  tags?: string[];
  href?: string;
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  ratio?: 'portrait' | 'square' | 'landscape' | 'wide';
  variant?: 'default' | 'compact' | 'row';
  className?: string;
  badge?: string;
  imageFit?: 'cover' | 'contain';
}

export function ResourceCard({
  index,
  kind,
  title,
  subtitle,
  description,
  image,
  imageAlt,
  accent,
  secondary,
  meta,
  tags,
  href,
  actions,
  footer,
  ratio = 'landscape',
  variant = 'default',
  className,
  badge,
  imageFit = 'cover',
}: ResourceCardProps) {
  const palette = getPalette(Number(String(index).replace(/\D/g, '')) || 0);
  const primary = accent || palette[0];
  const second = secondary || palette[1];

  if (variant === 'row') {
    return (
      <article className={cn('group grid gap-5 border-b border-line py-5 sm:grid-cols-[190px_1fr]', className)}>
        <ResourceMedia {...{ image, imageAlt: imageAlt || title, primary, second, ratio: 'square', label: title, index, imageFit }} />
        <div className="flex min-w-0 flex-col justify-between gap-4">
          <div>
            <ResourceMeta kind={kind} index={index} meta={meta} badge={badge} />
            <ResourceTitle title={title} subtitle={subtitle} href={href} />
            {description && <p className="mt-2 max-w-2xl text-[11.5px] leading-[1.75] text-muted">{description}</p>}
            {tags && tags.length > 0 && <TagRow tags={tags} />}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      </article>
    );
  }

  return (
    <article className={cn('group hover-lift flex flex-col border border-line bg-cream/80', className)}>
      <div className="relative overflow-hidden border-b border-line/80">
        <ResourceMedia {...{ image, imageAlt: imageAlt || title, primary, second, ratio, label: title, index, imageFit }} />
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="mono bg-paper/85 px-2 py-1 text-[7px] text-ink/65 backdrop-blur-sm">{kind}</span>
          {badge && <span className="mono bg-ink px-2 py-1 text-[7px] text-cream">{badge}</span>}
        </div>
        {href && (
          <Link href={href} aria-label={title} className="absolute inset-0 z-10">
            <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-cream/90 text-ink opacity-0 shadow-soft backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
              <ArrowUpRight size={14} />
            </span>
          </Link>
        )}
      </div>
      <div className={cn('flex flex-1 flex-col p-4', variant === 'compact' && 'p-3.5')}>
        <ResourceMeta kind={kind} index={index} meta={meta} hideKind />
        <ResourceTitle title={title} subtitle={subtitle} href={href} small={variant === 'compact'} />
        {description && <p className={cn('mt-2 text-[11px] leading-[1.7] text-muted', variant === 'compact' && 'line-clamp-2 text-[10.5px]')}>{description}</p>}
        {tags && tags.length > 0 && <TagRow tags={tags} />}
        {(actions || footer) && (
          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
            {actions}
            {footer}
          </div>
        )}
      </div>
    </article>
  );
}

function ResourceMedia({
  image,
  imageAlt,
  primary,
  second,
  ratio,
  label,
  index,
  imageFit,
}: {
  image?: string | null;
  imageAlt: string;
  primary: string;
  second: string;
  ratio: 'portrait' | 'square' | 'landscape' | 'wide';
  label: string;
  index: string | number;
  imageFit: 'cover' | 'contain';
}) {
  return (
    <MediaArtwork
      src={asset(image)}
      alt={imageAlt}
      accent={primary}
      secondary={second}
      ratio={ratio}
      label={label}
      index={String(index).padStart(2, '0')}
      className="w-full"
      imageClassName={cn(imageFit === 'contain' && 'object-contain p-6')}
    />
  );
}

function ResourceMeta({ kind, index, meta, badge, hideKind }: { kind: string; index: string | number; meta?: string; badge?: string; hideKind?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className={cn('mono text-[8px] text-muted', hideKind && 'text-muted/70')}>
        {hideKind ? `№ ${String(index).padStart(2, '0')}` : kind}
      </span>
      <span className="flex items-center gap-1.5">
        {meta && <span className="mono text-[7px] text-muted/60">{meta}</span>}
        {badge && <span className="mono text-[7px] text-rose-500">{badge}</span>}
      </span>
    </div>
  );
}

function ResourceTitle({ title, subtitle, href, small }: { title: string; subtitle?: string; href?: string; small?: boolean }) {
  return (
    <>
      <h3 className={cn('mt-1.5 text-balance font-semibold leading-tight tracking-[-0.01em]', small ? 'text-[14px]' : 'text-[17px]')}>
        {href ? (
          <Link href={href} className="link-underline relative z-20">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      {subtitle && <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-muted">{subtitle}</p>}
    </>
  );
}

function TagRow({ tags }: { tags: string[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {tags.slice(0, 4).map((tag) => (
        <Tag key={tag} className="px-2 py-1 text-[7px]">
          {tag}
        </Tag>
      ))}
    </div>
  );
}
