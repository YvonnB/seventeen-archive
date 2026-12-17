import galleryData from '@/data/gallery.json';
import type { GalleryImage, GalleryIndex } from './types';

const data = galleryData as GalleryIndex;

export const gallery = data;
export const galleryImages = data.images;
export const galleryCount = data.count;
export const galleryByYear = data.byYear;

export const galleryYearOptions = Object.entries(data.byYear).map(([year, count]) => ({
  year,
  count,
  label: year === 'archive' ? 'Archive' : year,
}));

export function galleryYearLabel(year: string) {
  return year === 'archive' ? 'Archive' : year;
}

export function galleryDateLabel(image: GalleryImage) {
  if (!image.date) return 'Undated';
  const [year, month, day] = image.date.split('-');
  return `${year}.${month}.${day}`;
}
