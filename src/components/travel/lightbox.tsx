'use client';

import Link from 'next/link';
import { CSSProperties, useCallback, useEffect, useRef } from 'react';
import { tripBySlug } from '@/data/trips';
import { Photo, photoSrc } from '@/lib/photos';
import { Img } from './img';
import styles from './lightbox.module.css';

interface Props {
  photos: Photo[];
  index: number | null;
  onChange: (index: number | null) => void;
  linkToTrip?: boolean;
}

export function Lightbox({ photos, index, onChange, linkToTrip }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;

  const step = useCallback(
    (by: number) => {
      if (index === null) return;
      onChange((index + by + photos.length) % photos.length);
    },
    [index, onChange, photos.length]
  );

  useEffect(() => {
    const el = dialog.current;
    if (open && !el?.open) el?.showModal();
    if (!open && el?.open) el.close();
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    for (const by of [1, -1]) {
      const near = photos[(index + by + photos.length) % photos.length];
      new Image().src = photoSrc(near, 1600);
    }
  }, [index, photos]);

  const photo = index === null ? null : photos[index];
  const trip = photo && tripBySlug(photo.slug);

  return (
    <dialog
      ref={dialog}
      className={styles.box}
      aria-label='Photo viewer'
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
        e.stopPropagation();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      {photo && (
        <>
          <div
            key={photo.slug + photo.name}
            className={styles.frame}
            style={
              {
                '--ratio': photo.ratio,
                // Already loaded by the page, so something shows immediately
                backgroundImage: `url("${photoSrc(photo)}")`,
              } as CSSProperties
            }
          >
            <Img photo={photo} sizes='100vw' eager />
          </div>
          <div className={styles.bar}>
            <button
              type='button'
              onClick={() => step(-1)}
              aria-label='Previous photo'
            >
              ←
            </button>
            <p>
              {photo.alt}
              {linkToTrip && trip && (
                <>
                  {' '}
                  <Link href={`/blog/${trip.slug}`}>
                    Open the {trip.place} story
                  </Link>
                </>
              )}
            </p>
            <span>
              {index! + 1} / {photos.length}
            </span>
            <button
              type='button'
              onClick={() => step(1)}
              aria-label='Next photo'
            >
              →
            </button>
            <button
              type='button'
              onClick={() => onChange(null)}
              aria-label='Close'
            >
              ✕
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
