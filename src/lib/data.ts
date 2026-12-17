import membersJson from '@/data/members.json';
import unitsJson from '@/data/units.json';
import musicJson from '@/data/music.json';
import videosJson from '@/data/videos.json';
import varietyJson from '@/data/variety.json';
import miniteenJson from '@/data/miniteen.json';
import merchJson from '@/data/merch.json';
import siteJson from '@/data/site.json';
import type {
  Album,
  Member,
  Merch,
  Miniteen,
  SiteInfo,
  Song,
  Unit,
  Variety,
  Video,
} from './types';

export const unitTypeLabels = {
  fixed: 'Fixed unit',
  special: 'Special unit',
  project: 'Project unit',
} as const;

export const members = membersJson as Member[];
export const units = unitsJson as Unit[];
export const albums = musicJson.albums as Album[];
export const songs = musicJson.songs as Song[];
export const videos = videosJson as Video[];
export const variety = varietyJson as Variety[];
export const miniteen = miniteenJson as Miniteen[];
export const merch = merchJson as Merch[];
export const site = siteJson as SiteInfo;

export const memberMap = new Map(members.map((member) => [member.id, member]));
export const unitMap = new Map(units.map((unit) => [unit.id, unit]));
export const albumMap = new Map(albums.map((album) => [album.id, album]));
export const songMap = new Map(songs.map((song) => [song.id, song]));

export function getMember(id: string) {
  return memberMap.get(id);
}

export function getUnit(id: string) {
  return unitMap.get(id);
}

export function getAlbum(id: string | undefined | null) {
  return id ? albumMap.get(id) : undefined;
}

export function getMemberName(id: string) {
  return memberMap.get(id)?.stageName ?? id;
}

export function getUnitName(id: string) {
  return unitMap.get(id)?.name ?? id;
}

export function getUnitMembers(unit: Unit) {
  return unit.memberIds.map((id) => memberMap.get(id)).filter(Boolean) as Member[];
}

export function getUnitsForMember(memberId: string) {
  return units.filter((unit) => unit.memberIds.includes(memberId));
}

export function getMembersForUnit(unitIds: string[]) {
  return members.filter((member) => member.unitIds.some((unitId) => unitIds.includes(unitId)));
}

export function getSongsForMember(memberId: string) {
  return songs.filter((song) => song.memberIds.includes(memberId));
}

export function getSongsForUnit(unitId: string) {
  return songs.filter((song) => song.unitIds.includes(unitId));
}

export function getAlbumsForUnit(unitId: string) {
  const unitSongs = getSongsForUnit(unitId);
  const ids = new Set(unitSongs.map((song) => song.albumId));
  return albums
    .filter((album) => ids.has(album.id))
    .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
}

export function getSongsForAlbum(albumId: string) {
  return songs.filter((song) => song.albumId === albumId);
}

export function getVideosForMember(memberId: string) {
  return videos.filter((video) => video.memberIds.includes(memberId));
}

export function getVideosForUnit(unitId: string) {
  return videos.filter((video) => video.unitIds.includes(unitId));
}

export function getVarietyForMember(memberId: string) {
  return variety.filter((item) => item.memberIds.includes(memberId));
}

export function getVarietyForUnit(unitId: string) {
  return variety.filter((item) => item.unitIds.includes(unitId));
}

export function getMiniteenForMember(memberId: string) {
  return miniteen.find((character) => character.memberId === memberId);
}

export function getMerchForMember(memberId: string) {
  return merch.filter((item) => item.memberIds?.includes(memberId));
}

export function getAlbumForSong(song: Song) {
  return getAlbum(song.albumId);
}

export function getSongStreamingLinks(song: Song) {
  return {
    appleMusic: song.appleMusicUrl?.trim() || null,
    spotify: song.spotifyUrl?.trim() || null,
  };
}

export function getAlbumStreamingLinks(album: Album) {
  return {
    appleMusic: album.appleMusicUrl?.trim() || null,
    spotify: album.spotifyUrl?.trim() || null,
  };
}

export function getLatestReleases(limit = 4) {
  return [...albums]
    .filter((album) => album.type !== 'Special Archive')
    .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
    .slice(0, limit);
}

export function getFeaturedSongs(limit = 6) {
  const featured = songs.filter((song) => song.featured);
  return (featured.length ? featured : songs).slice(0, limit);
}

export function getFeaturedVideos(limit = 4) {
  return videos.filter((video) => video.featured).slice(0, limit);
}

export const years = Array.from(
  new Set([
    ...songs.map((song) => song.year),
    ...albums.map((album) => album.year),
    ...videos.map((video) => video.year),
    ...variety.map((item) => item.year),
  ]),
).sort((a, b) => b - a);

export const contentStats = {
  members: members.length,
  units: units.length,
  albums: albums.length,
  songs: songs.length,
  videos: videos.length,
  variety: variety.length,
  miniteen: miniteen.length,
  merch: merch.length,
  eras: new Set(albums.map((album) => album.year)).size,
};

export interface Era {
  year: number;
  title: string;
  subtitle: string;
  description: string;
  albumId: string;
  accent: string;
  chapter: string;
}

export const eras: Era[] = [
  {
    year: 2015,
    title: 'The First Step',
    subtitle: '17 CARAT · BOYS BE',
    description: 'Thirteen names, one small stage, and a debut built in public.',
    albumId: 'a-17carat',
    accent: '#DDB6B5',
    chapter: 'Chapter I',
  },
  {
    year: 2016,
    title: 'Growing Pains',
    subtitle: 'Love & Letter · Going Seventeen',
    description: 'The first album, the first encore, the first real sense of scale.',
    albumId: 'a-loveletter',
    accent: '#E0C4A9',
    chapter: 'Chapter I',
  },
  {
    year: 2017,
    title: 'The Turn',
    subtitle: 'Al1 · TEEN, AGE',
    description: 'A darker palette and a bigger frame. The group starts writing its own legend.',
    albumId: 'a-al1',
    accent: '#BCC6D8',
    chapter: 'Chapter II',
  },
  {
    year: 2018,
    title: 'Side A, Side B',
    subtitle: 'Director’s Cut · You Make My Day',
    description: 'A repackage, a summer single and the first real sense that every B-side could headline.',
    albumId: 'a-youmakemyday',
    accent: '#D8C7B6',
    chapter: 'Chapter II',
  },
  {
    year: 2019,
    title: 'Into the Deep',
    subtitle: 'You Made My Dawn · An Ode',
    description: 'Fear, dawn and a group learning how to hold a stadium in silence.',
    albumId: 'a-anode',
    accent: '#A39182',
    chapter: 'Chapter II',
  },
  {
    year: 2020,
    title: 'The Pause',
    subtitle: 'Heng:garae · ; [Semicolon]',
    description: 'A joyful reset from a distance — and a promise to keep going.',
    albumId: 'a-semicolon',
    accent: '#CABCA7',
    chapter: 'Chapter III',
  },
  {
    year: 2021,
    title: 'Colour Theory',
    subtitle: 'Your Choice · Attacca',
    description: 'Soft-focus summer meets orchestral fire. The palette widens.',
    albumId: 'a-attacca',
    accent: '#A45B5B',
    chapter: 'Chapter III',
  },
  {
    year: 2022,
    title: 'Arena Scale',
    subtitle: 'Face the Sun · Sector 17',
    description: 'HOT, _WORLD, and a group that now fills the horizon.',
    albumId: 'a-facetsun',
    accent: '#D6C7A9',
    chapter: 'Chapter III',
  },
  {
    year: 2023,
    title: 'The Peak',
    subtitle: 'FML · SEVENTEENTH HEAVEN',
    description: 'A record-breaking year and an eighth-anniversary carnival.',
    albumId: 'a-fml',
    accent: '#E7D9C8',
    chapter: 'Chapter IV',
  },
  {
    year: 2024,
    title: 'Right Here',
    subtitle: '17 IS RIGHT HERE · SPILL THE FEELS',
    description: 'A decade in the rear-view, then a fresh spill of feeling.',
    albumId: 'a-spillthefeels',
    accent: '#E3AD70',
    chapter: 'Chapter IV',
  },
  {
    year: 2025,
    title: 'Burstday',
    subtitle: 'HAPPY BURSTDAY',
    description: 'Ten years of noise, joy and damage — celebrated all at once.',
    albumId: 'a-happyburstday',
    accent: '#CFC9BE',
    chapter: 'Chapter IV',
  },
  {
    year: 2026,
    title: 'New Frequencies',
    subtitle: 'DxS · V8 · Pi Cheolin · JxJ',
    description: 'The units multiply. The archive keeps growing sideways.',
    albumId: 'a-dreamscape',
    accent: '#B7B1A8',
    chapter: 'Chapter V',
  },
];

export function getEraForYear(year: number) {
  return eras.find((era) => era.year === year);
}

export interface SearchResult {
  id: string;
  type: 'Member' | 'Unit' | 'Song' | 'Stage' | 'Gallery' | 'Variety' | 'MINITEEN' | 'Merch';
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
}

export const searchIndex: SearchResult[] = [
  ...members.map((member) => ({
    id: `member-${member.id}`,
    type: 'Member' as const,
    title: member.stageName,
    subtitle: `${member.position} · ${member.realName}`,
    href: `/members/${member.id}`,
    keywords: [member.stageName, member.koreanName, member.realName, member.englishName, ...member.tags].join(' '),
  })),
  ...units.map((unit) => ({
    id: `unit-${unit.id}`,
    type: 'Unit' as const,
    title: unit.name,
    subtitle: `${unit.kindLabel} · ${unit.memberIds.length} members`,
    href: `/units/${unit.id}`,
    keywords: [unit.name, unit.koreanName, unit.tagline, ...unit.signatureTracks].join(' '),
  })),
  ...songs.map((song) => ({
    id: `song-${song.id}`,
    type: 'Song' as const,
    title: song.title,
    subtitle: `${song.albumTitle} · ${song.year}${song.persona ? ` · ${song.persona}` : ''}`,
    href: `/music/?q=${encodeURIComponent(song.title)}`,
    keywords: [song.title, song.albumTitle, song.persona, ...song.tags].join(' '),
  })),
  ...videos.map((video) => ({
    id: `video-${video.id}`,
    type: 'Stage' as const,
    title: video.title,
    subtitle: `${video.subtitle} · ${video.year}`,
    href: '/videos/',
    keywords: [video.title, video.subtitle, video.type, ...video.tags].join(' '),
  })),
  {
    id: 'gallery-official',
    type: 'Gallery' as const,
    title: 'Official Gallery',
    subtitle: '1,446 PLEDIS frames · year filter + lightbox',
    href: '/gallery/',
    keywords: 'gallery official pledis photo photographs images archive contact sheet 图库 官方',
  },
  ...variety.map((item) => ({
    id: `variety-${item.id}`,
    type: 'Variety' as const,
    title: item.title,
    subtitle: `${item.category} · ${item.year}`,
    href: '/variety/',
    keywords: [item.title, item.category, item.season, ...item.tags].join(' '),
  })),
  ...miniteen.map((character) => ({
    id: `miniteen-${character.id}`,
    type: 'MINITEEN' as const,
    title: character.name,
    subtitle: `${character.memberName} · ${character.motif}`,
    href: `/miniteen/#${character.id}`,
    keywords: [character.name, character.memberName, character.animal, character.motif].join(' '),
  })),
  ...merch.map((item) => ({
    id: `merch-${item.id}`,
    type: 'Merch' as const,
    title: item.title,
    subtitle: `${item.category} · ${item.edition}`,
    href: '/merch/',
    keywords: [item.title, item.category, item.edition, ...item.tags].join(' '),
  })),
];
