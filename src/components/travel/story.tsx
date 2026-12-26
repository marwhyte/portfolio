'use client';

import Link from 'next/link';
import {
  CSSProperties,
  Fragment,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Scene, Trip, trips } from '@/data/trips';
import { cloudinaryVideo, cloudinaryVideoPoster } from '@/lib/cloudinary';
import { distanceKm } from '@/lib/geo';
import { formatMonth, formatNumber } from '@/lib/journey';
import { photo, photosOf } from '@/lib/photos';
import { Elevation } from './elevation';
import { Img } from './img';
import { Lightbox } from './lightbox';
import { PhotoRows } from './photo-wall';
import styles from './story.module.css';

const imagesIn = (scene: Scene) =>
  scene.kind === 'full' ? [scene.img] : scene.kind === 'row' ? scene.imgs : [];

function Clip({ src, text }: { src: string; text?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = video.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 }
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <figure className={styles.clip}>
      <video
        ref={video}
        poster={cloudinaryVideoPoster(src)}
        muted={muted}
        loop
        playsInline
        controls
        preload='none'
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      >
        <source
          src={cloudinaryVideo(src, { width: 1080, format: 'mp4' })}
          type='video/mp4'
        />
        {/* Cloudinary answers 423 while it encodes a size for the first time */}
        <source src={cloudinaryVideo(src)} />
      </video>
      {text && <figcaption>{text}</figcaption>}
    </figure>
  );
}

function SceneView({
  scene,
  slug,
  onOpen,
}: {
  scene: Scene;
  slug: string;
  onOpen: (name: string) => void;
}) {
  switch (scene.kind) {
    case 'full': {
      const p = photo(slug, scene.img);
      return (
        <figure
          className={p.ratio < 1 ? styles.tall : styles.full}
          style={{ '--ratio': p.ratio } as CSSProperties}
        >
          <button
            type='button'
            onClick={() => onOpen(p.name)}
            aria-label={`Open photo: ${p.alt}`}
          >
            <Img
              photo={p}
              sizes={p.ratio < 1 ? '(max-width: 820px) 100vw, 60vw' : '100vw'}
            />
          </button>
          {scene.text && <figcaption>{scene.text}</figcaption>}
        </figure>
      );
    }
    case 'row':
      return (
        <figure className={styles.row} data-count={scene.imgs.length}>
          <div
            style={
              {
                '--ratio': scene.imgs.reduce(
                  (sum, name) => sum + photo(slug, name).ratio,
                  0
                ),
              } as CSSProperties
            }
          >
            {scene.imgs.map((name) => {
              const p = photo(slug, name);
              return (
                <button
                  key={name}
                  type='button'
                  onClick={() => onOpen(name)}
                  style={{ '--ratio': p.ratio } as CSSProperties}
                  aria-label={`Open photo: ${p.alt}`}
                >
                  <Img photo={p} sizes='(max-width: 820px) 80vw, 45vw' />
                </button>
              );
            })}
          </div>
          {scene.text && <figcaption>{scene.text}</figcaption>}
        </figure>
      );
    case 'number':
      return (
        <p className={styles.number}>
          <strong>
            {scene.value}
            {scene.unit && <small>{scene.unit}</small>}
          </strong>
          <span>{scene.text}</span>
        </p>
      );
    case 'quote':
      return (
        <blockquote className={styles.quote}>
          <p>{scene.text}</p>
          {scene.by && <footer>{scene.by}</footer>}
        </blockquote>
      );
    case 'video':
      return <Clip src={scene.src} text={scene.text} />;
    case 'day':
      return (
        <header className={styles.day}>
          <h2>{scene.title}</h2>
          <p>{scene.text}</p>
        </header>
      );
    case 'elevation':
      return <Elevation />;
  }
}

export function Story({ trip, children }: { trip: Trip; children: ReactNode }) {
  const [open, setOpen] = useState<number | null>(null);
  const cover = photo(trip.slug, trip.cover);

  const { shown, rest } = useMemo(() => {
    const names = new Set(trip.scenes.flatMap(imagesIn));
    return {
      shown: Array.from(names, (name) => photo(trip.slug, name)),
      rest: photosOf(trip.slug).filter((p) => !names.has(p.name)),
    };
  }, [trip]);
  const photos = useMemo(() => [...shown, ...rest], [shown, rest]);

  const index = trips.indexOf(trip);
  const next = trips[(index + 1) % trips.length];
  const isLast = index === trips.length - 1;

  return (
    <article style={{ '--accent': trip.accent } as CSSProperties}>
      <header className={styles.cover}>
        <Img photo={cover} sizes='100vw' eager />
        <div>
          <p>
            {trip.place === trip.country ? '' : `${trip.country}, `}
            {formatMonth(trip.date)}
          </p>
          <h1 data-long={trip.place.length > 9}>{trip.place}</h1>
        </div>
      </header>

      <div className={styles.opening}>
        <p>{trip.line}</p>
        <Link href={`/blog#${trip.slug}`}>← Back to the map</Link>
      </div>

      <div className={styles.scenes}>
        {trip.scenes.map((scene, i) => (
          <Fragment key={i}>
            <SceneView
              scene={scene}
              slug={trip.slug}
              onOpen={(name) =>
                setOpen(photos.findIndex((p) => p.name === name))
              }
            />
          </Fragment>
        ))}
      </div>

      {rest.length > 0 && (
        <section className={styles.rest}>
          <h2>The rest of the roll</h2>
          <PhotoRows photos={rest} onOpen={(i) => setOpen(shown.length + i)} />
        </section>
      )}

      {trip.written && (
        <details className={styles.long}>
          <summary>Read the long version, as I wrote it at the time</summary>
          <div className={styles.prose}>{children}</div>
        </details>
      )}

      <Link
        href={`/blog/${next.slug}`}
        className={styles.next}
        style={{ '--accent': next.accent } as CSSProperties}
      >
        <Img photo={photo(next.slug, next.cover)} sizes='100vw' />
        <div>
          <p>
            {isLast
              ? 'Back to where it started'
              : `Next stop, ${formatNumber(distanceKm(trip.coords, next.coords))} km away`}
          </p>
          <h2 data-long={next.place.length > 9}>{next.place}</h2>
        </div>
      </Link>

      <Lightbox photos={photos} index={open} onChange={setOpen} />
    </article>
  );
}
