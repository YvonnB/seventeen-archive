export type UnitType = 'fixed' | 'special' | 'project';

export interface Persona {
  id: string;
  name: string;
  koreanName: string;
  tagline: string;
  description: string;
  color: string;
  accent: string;
  tags: string[];
  image: string;
  note?: string;
}

export interface Member {
  id: string;
  stageName: string;
  koreanName: string;
  realName: string;
  englishName: string;
  birthday: string;
  unitIds: string[];
  position: string;
  color: string;
  portrait: string;
  tagline: string;
  bio: string;
  traits: string[];
  tags: string[];
  instagram?: string;
  persona?: Persona;
}

export interface Unit {
  id: string;
  name: string;
  koreanName: string;
  type: UnitType;
  memberIds: string[];
  debut: string;
  accent: string;
  secondary: string;
  tagline: string;
  description: string;
  signatureTracks: string[];
  latestAlbumId: string;
  image: string;
  kindLabel: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  type: string;
  releaseDate: string;
  year: number;
  cover: string;
  accent: string;
  description: string;
  appleMusicUrl: string;
  spotifyUrl: string;
  weverseUrl: string;
}

export interface Song {
  id: string;
  title: string;
  albumId: string;
  albumTitle: string;
  releaseDate: string;
  year: number;
  unitIds: string[];
  memberIds: string[];
  persona: string;
  tags: string[];
  isTitle: boolean;
  featured: boolean;
  cover: string;
  duration: string;
  appleMusicUrl: string;
  spotifyUrl: string;
  note: string;
}

export type VideoType = 'MV' | 'Practice' | 'Stage' | 'Concert' | 'Behind' | string;

export interface Video {
  id: string;
  title: string;
  subtitle: string;
  type: VideoType;
  year: number;
  date: string;
  albumId: string;
  memberIds: string[];
  unitIds: string[];
  description: string;
  tags: string[];
  duration: string;
  youtubeUrl: string;
  bilibiliUrl: string;
  featured: boolean;
  cover: string;
  accent: string;
}

export type VarietyCategory = 'GOING SEVENTEEN' | 'Originals' | 'Travel' | 'Member Shows' | string;

export interface Variety {
  id: string;
  title: string;
  category: VarietyCategory;
  year: number;
  season: string;
  episode: string;
  description: string;
  tags: string[];
  memberIds: string[];
  unitIds: string[];
  youtubeUrl: string;
  bilibiliUrl: string;
  thumbnail: string;
  accent: string;
  featured: boolean;
}

export type MiniteenAnimal =
  | 'rabbit'
  | 'deer'
  | 'cat-trio'
  | 'tiger'
  | 'fox'
  | 'sprout'
  | 'puppy'
  | 'potato'
  | 'fairy'
  | 'tangerine'
  | 'cat'
  | 'otter';

export interface Miniteen {
  id: string;
  name: string;
  memberId: string;
  memberName: string;
  animal: MiniteenAnimal;
  motif: string;
  color: string;
  blush: string;
  bg: string;
  description: string;
  personality: string[];
  weverseUrl: string;
}

export interface Merch {
  id: string;
  title: string;
  category: string;
  year: number;
  edition: string;
  description: string;
  tags: string[];
  accent: string;
  shopUrl: string;
  noticeUrl: string;
  featured: boolean;
  memberIds?: string[];
}

export interface SiteInfo {
  title: string;
  subtitle: string;
  description: string;
  edition: string;
  debutDate: string;
  memberCount: number;
  links: Record<string, string>;
}

export interface PlatformLink {
  label: 'Apple Music' | 'Spotify' | 'YouTube' | 'Bilibili' | 'Weverse' | string;
  href?: string | null;
  sublabel?: string;
}

export interface GalleryImage {
  id: string;
  date: string | null;
  year: string;
  path: string;
  width: number;
  height: number;
  title: string;
  sourceUrl: string;
}

export interface GalleryIndex {
  source: string;
  count: number;
  byYear: Record<string, number>;
  images: GalleryImage[];
}
