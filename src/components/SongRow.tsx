import Link from 'next/link';
import type { Song } from '@/lib/types';
import { asset, cn } from '@/lib/utils';
import { AudioLinks } from './PlatformButton';
import { Tag } from './Section';

export function SongRow({ song, index, compact = false, showAlbum = true }: { song: Song; index: number; compact?: boolean; showAlbum?: boolean }) {
  const hasLinks = Boolean(song.appleMusicUrl || song.spotifyUrl);
  return (
    <div className={cn('group grid items-center gap-3 border-b border-line/75 py-3.5 transition-colors hover:bg-cream/50 sm:gap-4', compact ? 'sm:grid-cols-[30px_44px_1fr_auto]' : 'sm:grid-cols-[34px_48px_1.5fr_1fr_auto]')}>
      <span className="mono hidden text-[8px] text-muted sm:block">{String(index).padStart(2, '0')}</span>
      <div className="hidden h-11 w-11 overflow-hidden border border-line bg-paper p-0.5 sm:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(song.cover)} alt="" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-[13px] font-semibold">{song.title}</p>
          {song.persona && <span className="mono border border-[#C7A15B]/50 bg-[#C7A15B]/10 px-1.5 py-0.5 text-[7px] text-[#8A6A2E]">{song.persona}</span>}
          {song.isTitle && <span className="mono text-[7px] text-rose-500">TITLE</span>}
        </div>
        <p className="mt-0.5 truncate text-[9px] uppercase tracking-[0.1em] text-muted">
          {song.albumTitle}{showAlbum ? ` · ${song.releaseDate.slice(0, 4)}` : ''}
        </p>
      </div>
      {!compact && (
        <div className="hidden flex-wrap gap-1.5 sm:flex">
          {song.tags.slice(0, 3).map((tag) => (
            <Tag key={tag} className="px-2 py-1 text-[7px]">{tag}</Tag>
          ))}
        </div>
      )}
      <div className="flex items-center justify-end gap-2">
        {hasLinks ? (
          <AudioLinks appleMusic={song.appleMusicUrl} spotify={song.spotifyUrl} size="xs" />
        ) : (
          <span className="mono text-[7px] uppercase tracking-[0.12em] text-muted/60">Archive only</span>
        )}
      </div>
    </div>
  );
}

export function SongMiniCard({ song, index }: { song: Song; index: number }) {
  return (
    <article className="group flex gap-3 border-b border-line/70 py-3">
      <span className="mono w-5 shrink-0 pt-1 text-[8px] text-muted">{String(index).padStart(2, '0')}</span>
      <div className="h-12 w-12 shrink-0 overflow-hidden border border-line bg-paper p-0.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(song.cover)} alt="" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[12px] font-semibold">{song.title}</p>
        <p className="mt-0.5 truncate text-[9px] uppercase tracking-[0.1em] text-muted">{song.albumTitle}</p>
        <div className="mt-1.5">
          <AudioLinks appleMusic={song.appleMusicUrl} spotify={song.spotifyUrl} size="xs" />
        </div>
      </div>
    </article>
  );
}

export function AlbumLine({ album, index }: { album: { id: string; title: string; cover: string; releaseDate: string; type: string; appleMusicUrl: string; spotifyUrl: string }; index: number }) {
  return (
    <div className="group flex items-center gap-4 border-b border-line py-4">
      <span className="mono w-6 text-[8px] text-muted">{String(index).padStart(2, '0')}</span>
      <div className="h-14 w-14 overflow-hidden border border-line bg-paper p-1">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(album.cover)} alt="" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-semibold">{album.title}</p>
        <p className="mt-0.5 text-[9px] uppercase tracking-[0.1em] text-muted">{album.type} · {album.releaseDate.slice(0, 4)}</p>
      </div>
      <AudioLinks appleMusic={album.appleMusicUrl} spotify={album.spotifyUrl} size="xs" />
    </div>
  );
}

export function SectionTabs({ items }: { items: Array<{ label: string; href: string; count?: number }> }) {
  return (
    <nav className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line pb-0">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="group shrink-0 border-b-2 border-transparent px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:border-ink/30 hover:text-ink">
          {item.label}
          {typeof item.count === 'number' && <span className="mono ml-1 text-[7px] text-muted/60">{item.count}</span>}
        </Link>
      ))}
    </nav>
  );
}
