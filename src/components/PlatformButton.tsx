import { ArrowUpRight, Music2, ShoppingBag, Sparkles, Youtube } from 'lucide-react';
import { cn } from '@/lib/utils';

export type PlatformName = 'Apple Music' | 'Spotify' | 'YouTube' | 'Bilibili' | 'Weverse' | 'Notice' | string;

const BRANDS: Record<string, { color: string; tint: string; label: string }> = {
  'Apple Music': { color: '#E23A57', tint: 'rgba(226,58,87,0.08)', label: 'Apple Music' },
  Spotify: { color: '#1DB954', tint: 'rgba(29,185,84,0.09)', label: 'Spotify' },
  YouTube: { color: '#FF0033', tint: 'rgba(255,0,51,0.07)', label: 'YouTube' },
  Bilibili: { color: '#FB7299', tint: 'rgba(251,114,153,0.1)', label: 'Bilibili' },
  Weverse: { color: '#00A88F', tint: 'rgba(0,196,167,0.1)', label: 'Weverse' },
  Notice: { color: '#718BB9', tint: 'rgba(146,168,209,0.12)', label: 'Official' },
};

function BrandIcon({ platform, size = 12 }: { platform: string; size?: number }) {
  if (platform === 'Apple Music') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z" />
      </svg>
    );
  }
  if (platform === 'Spotify') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.59 14.42a.78.78 0 0 1-1.07.26c-2.94-1.8-6.64-2.2-11-1.2a.78.78 0 0 1-.35-1.52c4.75-1.09 8.84-.63 12.16 1.39.36.22.47.7.26 1.07Zm1.22-2.72a.97.97 0 0 1-1.34.32c-3.36-2.07-8.48-2.67-12.45-1.46a.97.97 0 1 1-.56-1.86c4.53-1.38 10.17-.71 14.03 1.66.46.28.6.88.32 1.34Zm.1-2.83C14.06 8.47 7.7 8.26 4.18 9.33a1.17 1.17 0 0 1-.68-2.23C7.55 5.87 14.6 6.12 18.99 8.72a1.17 1.17 0 0 1-1.08 2.15Z" />
      </svg>
    );
  }
  if (platform === 'YouTube') {
    return <Youtube size={size + 1} strokeWidth={2.2} aria-hidden />;
  }
  if (platform === 'Bilibili') {
    return (
      <svg width={size + 1} height={size + 1} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M6.5 5.5 4 3" />
        <path d="m17.5 5.5 2.5-2.5" />
        <rect x="2.5" y="6" width="19" height="14" rx="3" />
        <path d="M8 11.5v2M16 11.5v2" />
      </svg>
    );
  }
  if (platform === 'Weverse') {
    return <Sparkles size={size} strokeWidth={2.1} aria-hidden />;
  }
  return <ShoppingBag size={size} strokeWidth={1.9} aria-hidden />;
}

interface PlatformButtonProps {
  platform: PlatformName;
  href?: string | null;
  label?: string;
  size?: 'xs' | 'sm' | 'md';
  tone?: 'light' | 'dark';
  className?: string;
  showIcon?: boolean;
}

export function PlatformButton({ platform, href, label, size = 'sm', tone = 'light', className, showIcon = true }: PlatformButtonProps) {
  if (!href || !href.trim()) return null;
  const brand = BRANDS[platform] ?? { color: '#1A191D', tint: 'rgba(26,25,29,0.06)', label: platform };
  const sizes = {
    xs: 'h-7 px-2.5 text-[8px] gap-1.5',
    sm: 'h-8 px-3 text-[9px] gap-1.5',
    md: 'h-10 px-4 text-[10px] gap-2',
  };
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${platform}`}
      className={cn(
        'group/btn inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border font-semibold uppercase tracking-[0.1em] transition-all duration-300',
        sizes[size],
        tone === 'dark' ? 'border-white/20 text-cream/90 hover:bg-white/10' : 'border-line/90 text-ink/75',
        className,
      )}
      style={{
        ['--brand' as string]: brand.color,
        ['--brand-tint' as string]: brand.tint,
      }}
      onMouseEnter={undefined}
    >
      {showIcon && (
        <span className="transition-transform duration-300 group-hover/btn:scale-110" style={{ color: brand.color }}>
          <BrandIcon platform={platform} size={size === 'md' ? 14 : 11} />
        </span>
      )}
      <span>{label ?? brand.label}</span>
      <ArrowUpRight size={size === 'md' ? 13 : 10} className="text-muted/60 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
    </a>
  );
}

export function PlatformButtonGroup({
  links,
  size = 'sm',
  tone = 'light',
  className,
}: {
  links: Array<{ platform: PlatformName; href?: string | null; label?: string }>;
  size?: 'xs' | 'sm' | 'md';
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const visible = links.filter((link) => Boolean(link.href && link.href.trim()));
  if (visible.length === 0) return null;
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {visible.map((link) => (
        <PlatformButton key={link.platform} platform={link.platform} href={link.href} label={link.label} size={size} tone={tone} />
      ))}
    </div>
  );
}

export function AudioLinks({ appleMusic, spotify, size = 'sm', tone = 'light', className }: { appleMusic?: string | null; spotify?: string | null; size?: 'xs' | 'sm' | 'md'; tone?: 'light' | 'dark'; className?: string }) {
  return <PlatformButtonGroup links={[{ platform: 'Apple Music', href: appleMusic }, { platform: 'Spotify', href: spotify }]} size={size} tone={tone} className={className} />;
}

export function VideoLinks({ youtube, bilibili, size = 'sm', tone = 'light', className }: { youtube?: string | null; bilibili?: string | null; size?: 'xs' | 'sm' | 'md'; tone?: 'light' | 'dark'; className?: string }) {
  return <PlatformButtonGroup links={[{ platform: 'YouTube', href: youtube }, { platform: 'Bilibili', href: bilibili }]} size={size} tone={tone} className={className} />;
}

export function ShopLinks({ shop, notice, size = 'sm', tone = 'light', className }: { shop?: string | null; notice?: string | null; size?: 'xs' | 'sm' | 'md'; tone?: 'light' | 'dark'; className?: string }) {
  return <PlatformButtonGroup links={[{ platform: 'Weverse', href: shop, label: 'Weverse Shop' }, { platform: 'Notice', href: notice, label: 'Official' }]} size={size} tone={tone} className={className} />;
}

export function MusicGlyph({ className }: { className?: string }) {
  return <Music2 className={className} strokeWidth={1.5} />;
}
