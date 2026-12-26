'use client';

import { CSSProperties, useMemo, useState } from 'react';
import { trips } from '@/data/trips';
import { Photo, allPhotos } from '@/lib/photos';
import { Img } from './img';
import { Lightbox } from './lightbox';
import styles from './photo-wall.module.css';

/** Rows of equal height that fill the width, without cropping much */
export function PhotoRows({
  photos,
  onOpen,
}: {
  photos: Photo[];
  onOpen: (index: number) => void;
}) {
  return (
    <div className={styles.rows}>
      {photos.map((p, i) => (
        <button
          key={p.slug + p.name}
          type='button'
          onClick={() => onOpen(i)}
          style={{ '--ratio': p.ratio } as CSSProperties}
          aria-label={`Open photo: ${p.alt}`}
        >
          <Img photo={p} sizes='(max-width: 820px) 60vw, 30vw' />
        </button>
      ))}
    </div>
  );
}

function shuffled<T>(items: T[]) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const countries = Array.from(
  new Set(trips.filter((t) => t.codes.length === 1).map((t) => t.country))
);

export function PhotoWall() {
  const [country, setCountry] = useState('');
  const [order, setOrder] = useState<Photo[] | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  const photos = useMemo(() => {
    const all = order ?? allPhotos().reverse();
    if (!country) return all;
    const slugs = trips
      .filter((t) => t.country.includes(country))
      .map((t) => t.slug);
    return all.filter((p) => slugs.includes(p.slug));
  }, [order, country]);

  return (
    <>
      <div className={styles.tools}>
        <label>
          Country
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value=''>All countries</option>
            {countries.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <button type='button' onClick={() => setOrder(shuffled(allPhotos()))}>
          Shuffle
        </button>
        <p aria-live='polite'>{photos.length} photos</p>
      </div>
      <PhotoRows photos={photos} onOpen={setOpen} />
      <Lightbox photos={photos} index={open} onChange={setOpen} linkToTrip />
    </>
  );
}
