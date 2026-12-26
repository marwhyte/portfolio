import photos from '@/data/photos.json';
import { Trip, trips } from '@/data/trips';
import { cloudinaryImage, cloudinarySrcSet } from './cloudinary';

export interface Photo {
  slug: string;
  name: string;
  alt: string;
  ratio: number;
  color: string;
}

// Every distinct width is a stored Cloudinary transformation, so all travel
// photos share this one set.
const WIDTHS = [480, 960, 1600, 2400];

const library = photos as unknown as Record<
  string,
  Record<string, [number, string]>
>;

const captions = new Map<string, string>();
for (const trip of trips) {
  for (const scene of trip.scenes) {
    if (scene.kind === 'full' && scene.text) {
      captions.set(`${trip.slug}/${scene.img}`, scene.text);
    }
  }
}

function describe(trip: Trip | undefined, slug: string, name: string) {
  const caption = captions.get(`${slug}/${name}`);
  if (caption) return caption;
  const words = name.replace(/\.\w+$/, '').replace(/-/g, ' ');
  const isCameraName = /^(IMG_|FullSize|[0-9a-f]{8} )/.test(words);
  const place = trip?.place ?? slug;
  return isCameraName ? `Photo from ${place}` : `${words}, ${place}`;
}

export function photo(slug: string, name: string): Photo {
  const [ratio, color] = library[slug]?.[name] ?? [0.75, '#222222'];
  const trip = trips.find((t) => t.slug === slug);
  return { slug, name, ratio, color, alt: describe(trip, slug, name) };
}

export const photosOf = (slug: string) =>
  Object.keys(library[slug] ?? {}).map((name) => photo(slug, name));

export const allPhotos = () => trips.flatMap((trip) => photosOf(trip.slug));

export const photoSrc = (p: Photo, width: (typeof WIDTHS)[number] = 960) =>
  cloudinaryImage(encodeURI(`${p.slug}/${p.name}`), { width });

export const photoSrcSet = (p: Photo) =>
  cloudinarySrcSet(encodeURI(`${p.slug}/${p.name}`), WIDTHS);
