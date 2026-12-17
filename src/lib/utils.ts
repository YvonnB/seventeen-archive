export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function asset(path: string | undefined | null) {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path)) return path;
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

export function formatDate(date: string, lang: 'en' | 'ko' = 'en') {
  if (!date) return '';
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-GB', {
    year: 'numeric',
    month: lang === 'ko' ? '2-digit' : 'short',
    day: '2-digit',
  }).format(parsed);
}

export function formatYear(date: string) {
  return date ? date.slice(0, 4) : '';
}

export function padIndex(index: number, length = 2) {
  return String(index).padStart(length, '0');
}

export function plural(count: number, singular: string, pluralForm = `${singular}s`) {
  return `${count} ${count === 1 ? singular : pluralForm}`;
}

export function unique<T>(items: T[]) {
  return Array.from(new Set(items));
}

export function sortByDateDesc<T extends { releaseDate?: string; date?: string; year: number }>(items: T[]) {
  return [...items].sort((a, b) => {
    const aDate = a.releaseDate || a.date || String(a.year);
    const bDate = b.releaseDate || b.date || String(b.year);
    return bDate.localeCompare(aDate);
  });
}

export function searchUrl(platform: 'youtube' | 'bilibili', query: string) {
  if (platform === 'youtube') {
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  }
  return `https://search.bilibili.com/all?keyword=${encodeURIComponent(query)}`;
}

export function dateParts(date: string) {
  const [year, month, day] = date.split('-');
  return { year, month, day };
}

export function initials(name: string) {
  return name
    .replace(/[^a-zA-Z0-9 ]/g, '')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
