import membersJson from "../data/members.json";
import unitsJson from "../data/units.json";
import musicJson from "../data/music.json";
import videosJson from "../data/videos.json";
import varietyJson from "../data/variety.json";
import varietyAppearancesJson from "../data/variety_appearances.json";
import insideSeventeenJson from "../data/inside_seventeen.json";
import svtRecordJson from "../data/svt_record.json";
import miniteenJson from "../data/miniteen.json";
import merchJson from "../data/merch.json";
import caratlandJson from "../data/caratland.json";
import galleryJson from "../data/gallery.json";
import unitLiveJson from "../data/unit_live.json";
import concertsJson from "../data/concerts.json";
import albumThemesJson from "../data/album_themes.json";
import instagramJson from "../data/instagram.json";

/** Base-path aware asset URL (GitHub Pages project site). */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!path) return "";
  if (/^https?:\/\//.test(path)) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export type UnitLive = {
  unitId: string; unitName?: string; name: string; kind?: string;
  city: string; date: string; venue?: string; source?: string;
};
export type Member = {
  id: string; name: string; nameFull?: string; birthday?: string;
  role?: string; unitIds?: string[]; image?: string; imageSourceUrl?: string;
  bio?: string; representativeSongs?: string[];
};
export type Unit = {
  id: string; name: string; nameFull?: string; type?: string;
  memberIds?: string[]; debutDate?: string; source?: string;
};
export type Album = {
  id: string; title: string; releaseDate?: string; type?: string;
  titleTrack?: string; owner?: string; appleMusic?: string; spotify?: string;
  cover?: string; note?: string;
};
export type Song = {
  id: string; title: string; albumId?: string; albumTitle?: string;
  releaseDate?: string; isTitleTrack?: boolean; trackNo?: number;
  appleMusic?: string; spotify?: string; linksFromAlbum?: boolean;
};
export type Video = {
  id: string; type: string; title: string; date?: string;
  youtube?: string; bilibili?: string; cover?: string; note?: string;
  albumId?: string; playlistOrder?: number; song?: string; program?: string;
  tour?: string; city?: string; venue?: string; isFirstPlace?: boolean;
};
export type Variety = {
  id: string; title: string; category?: string; date?: string;
  youtube?: string; bilibili?: string; cover?: string; note?: string;
  episode?: string; highlight?: string; memberIds?: string[];
};
/** External variety appearance （综艺出演表）: list rows on /variety/,
 *  no cover art yet (site owner's spec, 2026-12-24). */
export type VarietyAppearance = {
  id: string; title: string; titleOriginal?: string; date?: string;
  members?: string; memberIds?: string[]; type?: string; platform?: string;
  youtube?: string; bilibili?: string; episode?: string;
  inVarietySheet?: boolean; pendingVerify?: boolean; note?: string;
};
/** 幕后花絮 (master table v34): [INSIDE SEVENTEEN] videos from the
 *  official YouTube channel. date is approximate (yt-dlp), so the site
 *  shows year-month only. id is the YouTube video id. */
export type InsideSeventeen = {
  id: string; title: string; youtube?: string; cover?: string;
  duration?: string; date?: string; note?: string;
};
/** SVT Record (master table v35): [SVT Record] videos from the
 *  official YouTube channel, same shape as InsideSeventeen. */
export type SvtRecord = InsideSeventeen;
export type MiniTeen = {
  id: string; name: string; memberId?: string | null; member?: string;
  imageLocal?: string; description?: string; color?: string; debut?: string;
  merch?: string[];
};
export type Merch = {
  id: string; name: string; category?: string; owner?: string;
  memberIds?: string[]; releaseDate?: string; price?: string; status?: string;
  weverseShop?: string; image?: string;
};
export type CaratLand = {
  id: string; edition?: number; editionLabel?: string; name?: string;
  year?: string; dates?: string; startDate?: string; city?: string;
  venue?: string; format?: string; members?: string; setlist?: string[];
  special?: string; youtube?: string; bilibili?: string; cover?: string; note?: string;
};
export type GalleryItem = {
  id: string; date?: string | null; year?: string; path?: string;
  width?: number; height?: number; title?: string; sourceUrl?: string;
};

export const members = membersJson as Member[];
export const units = unitsJson as Unit[];
export const albums = (musicJson as { albums: Album[]; songs: Song[] }).albums;
export const songs = (musicJson as { albums: Album[]; songs: Song[] }).songs;
export const videos = videosJson as Video[];
export const variety = varietyJson as Variety[];
export const varietyAppearances = varietyAppearancesJson as VarietyAppearance[];
export const insideSeventeen = insideSeventeenJson as InsideSeventeen[];
export const svtRecord = svtRecordJson as SvtRecord[];
export const miniteenAll = miniteenJson as MiniTeen[];
export const merch = merchJson as Merch[];
export const caratland = caratlandJson as CaratLand[];
export const gallery = galleryJson as GalleryItem[];
export const unitLive = unitLiveJson as UnitLive[];

export type ConcertShow = {
  date: string; city: string; venue: string;
  status?: "cancelled"; note?: string; watch?: string;
};
export type ConcertGroup = {
  id: string; label: string;
  kind: "tour" | "standalone" | "online" | "cancelled-tour";
  source: string; subtitle?: string; poster?: string; extraPoster?: string;
  videoTour?: string; shows: ConcertShow[];
};
export const concertData = concertsJson as ConcertGroup[];

/** Complete group-concert itinerary (concerts.json, verified 2026-12-11
 *  against each tour's Wikipedia table). Existing official-video rows in
 *  videos.json are matched back by tour + date so their 观看 links are
 *  preserved on the full list; NEW_ rows are copied verbatim. Cancelled
 *  shows carry status:"cancelled" and never count as held. */
export function concertGroups(): ConcertGroup[] {
  return concertData.map((g) => ({
    ...g,
    shows: g.shows.map((show) => {
      if (!g.videoTour || show.status === "cancelled") return show;
      const video = videos.find(
        (v) => v.type === "concert" && v.tour === g.videoTour && v.date === show.date
      );
      const watch = video?.youtube || video?.bilibili || "";
      return watch ? { ...show, watch } : show;
    }),
  }));
}
export function concertStats() {
  const groups = concertGroups();
  const held = (g: ConcertGroup) => g.shows.filter((s) => s.status !== "cancelled").length;
  const tours = groups.filter((g) => g.kind === "tour");
  return {
    tours,
    tourCount: tours.length,
    tourShows: tours.reduce((n, g) => n + held(g), 0),
    otherShows: groups
      .filter((g) => g.kind === "standalone" || g.kind === "online")
      .reduce((n, g) => n + held(g), 0),
  };
}

/** Albums of one unit (by unitIds). Picheolin is DINO's persona, not a
 *  formal unit: its only release, 吉BOARD, is matched explicitly. */
export function albumsOfUnit(unitId: string): Album[] {
  if (unitId === "picheolin") return albums.filter((a) => a.id === "board");
  return albums
    .filter((a) => (a as Album & { unitIds?: string[] }).unitIds?.includes(unitId))
    .sort((a, b) => (b.releaseDate || "").localeCompare(a.releaseDate || ""));
}

/** Release category for the unit page: 专辑 / 单曲 / EP.
 *  Explicit map from the cover-map release types (Single Album → 单曲,
 *  Mini Album → EP); fallback by the coarse music.json type. */
const RELEASE_CATEGORY: Record<string, "专辑" | "单曲" | "EP"> = {
  "just-do-it": "单曲",
  "second-wind": "单曲",
  "this-man": "单曲",
  teleparty: "单曲",
  beam: "单曲",
  "hype-vibes": "EP",
  serenade: "EP",
  "feel-me": "单曲",
  "one-spotify-singles": "单曲",
  dreamscape: "EP",
  v8: "EP",
  board: "EP",
};
export function releaseCategory(a: Album): "专辑" | "单曲" | "EP" {
  if (RELEASE_CATEGORY[a.id]) return RELEASE_CATEGORY[a.id];
  if (a.type === "digital-single") return "单曲";
  return "专辑";
}

/** Units verified to have NO dedicated live show (checked 2026-12-11). */
export const NO_LIVE_VERIFIED = ["jxw"];

/** Verified sub-unit live shows (concerts / fan meetings / fan parties;
 *  compilations and award shows excluded). See src/data/unit_live.json. */
export function unitLiveShows(unitId: string): UnitLive[] {
  return unitLive
    .filter((s) => s.unitId === unitId)
    .sort((a, b) => (a.date || "").localeCompare(b.date || ""));
}

/** MV cover: table cover first, otherwise the official YouTube thumbnail
 *  of the MV itself (never an invented image). */
export function mvCover(v: Video): string {
  if (v.cover) return v.cover;
  const yt = youtubeId(v.youtube);
  return yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : "";
}

/** MiniTeen is 13 characters only — BongBong (memberId null) is NOT MiniTeen. */
export const miniteen = miniteenAll.filter((m) => m.memberId);

/** MiniTeen character art, stored locally in public/images/miniteen/
 *  (miniteen1.png … miniteen13.png, 800×800), keyed by member id.
 *  Numbering follows work/miniteen_kprofiles_images.md. */
const MINITEEN_IMG: Record<string, string> = {
  "s-coups": "/images/miniteen/miniteen1.png",
  jeonghan: "/images/miniteen/miniteen2.png",
  joshua: "/images/miniteen/miniteen3.png",
  jun: "/images/miniteen/miniteen4.png",
  hoshi: "/images/miniteen/miniteen5.png",
  wonwoo: "/images/miniteen/miniteen6.png",
  woozi: "/images/miniteen/miniteen7.png",
  "the-8": "/images/miniteen/miniteen8.png",
  seungkwan: "/images/miniteen/miniteen9.png",
  dino: "/images/miniteen/miniteen10.png",
  mingyu: "/images/miniteen/miniteen11.png",
  dk: "/images/miniteen/miniteen12.png",
  vernon: "/images/miniteen/miniteen13.png",
};
export function miniteenImage(m: MiniTeen): string {
  return (m.memberId && MINITEEN_IMG[m.memberId]) || "";
}

/** Album covers whose files live in public/images/covers/ (not in the master table). */
const COVER_OVERRIDE: Record<string, string> = {
  wait: "/images/covers/wait.jpg",
  "feel-me": "/images/covers/feel-me.jpg",
  "one-spotify-singles": "/images/covers/one-spotify-singles.jpg",
};
export function albumCover(a: Album): string {
  return COVER_OVERRIDE[a.id] || a.cover || "";
}

/** Albums newest first. */
export const albumsByDate = [...albums].sort((a, b) =>
  (b.releaseDate || "").localeCompare(a.releaseDate || "")
);

export function memberById(id: string): Member | undefined {
  return members.find((m) => m.id === id);
}
export function unitById(id: string): Unit | undefined {
  return units.find((u) => u.id === id);
}
export function albumById(id: string): Album | undefined {
  return albums.find((a) => a.id === id);
}
export function songsOfAlbum(albumId: string): Song[] {
  return songs
    .filter((s) => s.albumId === albumId)
    .sort((a, b) => (a.trackNo || 0) - (b.trackNo || 0));
}

/** MV feed order: official YouTube MUSIC VIDEO playlist 1–90, then the rest newest first. */
export const mvFeed = (() => {
  const mvs = videos.filter((v) => v.type === "mv");
  const inList = mvs
    .filter((v) => v.playlistOrder)
    .sort((a, b) => (a.playlistOrder || 0) - (b.playlistOrder || 0));
  const rest = mvs
    .filter((v) => !v.playlistOrder)
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  return [...inList, ...rest];
})();

export function youtubeId(url?: string): string {
  if (!url) return "";
  const m = url.match(/[?&]v=([\w-]{6,})/) || url.match(/youtu\.be\/([\w-]{6,})/);
  return m ? m[1] : "";
}
export function bilibiliBv(url?: string): string {
  if (!url) return "";
  const m = url.match(/BV[\w]+/);
  return m ? m[0] : "";
}
/** ?p=N part of a Bilibili link (default "1"); kept in the embed URL. */
export function bilibiliPage(url?: string): string {
  if (!url) return "1";
  const m = url.match(/[?&]p=(\d+)/);
  return m ? m[1] : "1";
}

/** Concert tour groups, in the order used on the concerts page.
 *  V8 LIVE is deliberately not a tour group: V8 is a sub-unit, so its
 *  shows appear only in the sub-unit concert timeline (site owner's
 *  spec, 2026-12-11). Its rows stay in videos.json untouched. */
export const TOUR_ORDER = [
  "DIAMOND EDGE",
  "ODE TO YOU",
  "BE THE SUN",
  "FOLLOW",
  "FOLLOW AGAIN",
  "RIGHT HERE",
  "NEW_",
];
export const TOUR_LABEL: Record<string, string> = {};
export function tourGroups(): { tour: string; label: string; items: Video[] }[] {
  const concerts = videos.filter((v) => v.type === "concert");
  const groups = TOUR_ORDER.map((tour) => ({
    tour,
    label: TOUR_LABEL[tour] || tour,
    items: concerts
      .filter((v) => v.tour === tour)
      .sort((a, b) => (a.date || "").localeCompare(b.date || "")),
  })).filter((g) => g.items.length > 0);
  const ungrouped = concerts
    .filter((v) => !v.tour)
    .sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  if (ungrouped.length > 0) groups.push({ tour: "", label: "其他现场", items: ungrouped });
  return groups;
}

/** Album detail background colour (cover-derived, ≥80% opacity; solid).
 *  Superseded by albumTheme() below; kept for compatibility. */
export const ALBUM_BG: Record<string, string> = {
  "sector-17": "#FFD253",
  "happy-burstday": "#E0E0E0",
};
export function albumBg(a: Album): string {
  return ALBUM_BG[a.id] || "#E7ECF6";
}

/** Per-album detail-page theme (Figma design, 2026-12-14): each album has
 *  its own background/text/accent colours and display font, coordinated
 *  with its cover. Hand-maintained in src/data/album_themes.json — the
 *  Excel conversion script does not overwrite that file. */
export type AlbumTheme = {
  bg: string;
  /** Optional same-family gradient (CSS background value); bg remains the
   *  representative colour used for nav light/dark detection. */
  bgGradient?: string;
  fg: string;
  accent?: string;
  font: "pirata" | "playfair" | "archivo" | "bebas" | "quicksand" | "caveat";
  description?: string;
};
const ALBUM_THEMES = (
  albumThemesJson as unknown as { themes: Record<string, AlbumTheme> }
).themes;
export function albumTheme(a: Album): AlbumTheme {
  return (
    ALBUM_THEMES[a.id] || { bg: "#E7ECF6", fg: "#1D1D1F", accent: "#5B7DB8", font: "playfair" }
  );
}

export type InstagramPost = {
  id: string; url: string; image?: string | null; caption?: string; date?: string;
  type?: "photo" | "carousel" | "reel"; pinned?: boolean;
};
export type InstagramAccount = {
  id: string; name: string; handle: string; url: string;
  type: "official" | "member"; image?: string;
  profile: {
    avatar: string | null; displayName?: string; postsCount?: number;
    followers: string | number | null; following?: number; bio: string | null;
  };
  posts: InstagramPost[]; fetchedAt: string | null;
};
/** Instagram accounts (official + 13 members, handles verified 2026-12-28).
 *  Profile + latest 12 posts scraped 2026-12-28 from the user's logged-in
 *  browser; thumbnails downloaded locally. Posts whose thumbnail could not
 *  be fetched keep image=null and render as a light title block. */
export const instagramAccounts = instagramJson as unknown as InstagramAccount[];
export function instagramById(id: string) {
  return instagramAccounts.find((a) => a.id === id);
}

export const NAV_ITEMS = [
  { href: "/members/", label: "Members", zh: "成员" },
  { href: "/units/", label: "Units", zh: "小分队" },
  { href: "/music/", label: "Music", zh: "音乐" },
  { href: "/videos/", label: "Videos", zh: "视频" },
  { href: "/variety/", label: "Variety", zh: "综艺" },
  { href: "/gallery/", label: "Gallery", zh: "图库" },
  { href: "/instagram/", label: "Instagram", zh: "ins" },
  { href: "/miniteen/", label: "MINITEEN", zh: "MiniTeen" },
  { href: "/concerts/", label: "Concert", zh: "演唱会" },
  { href: "/caratland/", label: "Carat Land", zh: "克拉岛" },
  { href: "/merch/", label: "Merch", zh: "周边" },
  { href: "/about/", label: "About", zh: "关于" },
];
