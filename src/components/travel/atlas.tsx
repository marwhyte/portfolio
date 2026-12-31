'use client';

import Link from 'next/link';
import { CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import { trips } from '@/data/trips';
import { LatLon, along, distanceKm, formatCoords } from '@/lib/geo';
import { GlobeArc, GlobePin, drawGlobe, fitCanvas } from '@/lib/globe';
import { formatMonth, formatNumber, kmAtStop } from '@/lib/journey';
import { photo, photosOf } from '@/lib/photos';
import { Img } from './img';
import styles from './atlas.module.css';

const LAST = trips.length;
const AUTOPLAY_MS = 5200;

// This React drops a boolean `inert`, while its types only accept one
const inertUnless = (live: boolean): object => (live ? {} : { inert: '' });

const smooth = (t: number) => {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Not innerHeight: that changes as a phone's address bar slides, which would
// move the map without any scrolling
const scrollRange = (track: HTMLElement, stage: HTMLElement) =>
  track.offsetHeight - stage.offsetHeight;

/**
 * Position 0 is the intro and position n is stop n. Between stops the first
 * and last quarter of the scroll hold still, so each place gets a moment.
 */
function cameraAt(position: number, idleLon: number) {
  const base = Math.max(0, Math.min(LAST, position));
  const from = Math.floor(base);
  const t = smooth((base - from - 0.22) / 0.56);

  if (from === 0) {
    const start: LatLon = [12, idleLon];
    return {
      center: along(start, trips[0].coords, t),
      zoom: mix(0, 1, t),
      leg: 0,
      t,
    };
  }
  const a = trips[from - 1];
  const b = trips[Math.min(from, LAST - 1)];
  const far = Math.min(1, distanceKm(a.coords, b.coords) / 6000);
  return {
    center: along(a.coords, b.coords, t),
    zoom: 1 - Math.sin(Math.PI * t) * 0.75 * far,
    leg: from,
    t,
  };
}

export function Atlas() {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const odometer = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  const goTo = useCallback((position: number, instant = false) => {
    const el = track.current;
    if (!el || !canvas.current) return;
    const step = scrollRange(el, canvas.current) / LAST;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: el.offsetTop + Math.max(0, Math.min(LAST, position)) * step,
      behavior: instant || reduce ? 'instant' : 'smooth',
    });
  }, []);

  useEffect(() => {
    const slug = window.location.hash.slice(1);
    if (slug === 'fly') setPlaying(true);
    const index = trips.findIndex((trip) => trip.slug === slug);
    if (index >= 0) goTo(index + 1, true);
  }, [goTo]);

  useEffect(() => {
    const el = canvas.current;
    const scroller = track.current;
    const clear = front.current;
    if (!el || !scroller || !clear) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let view = fitCanvas(el);
    let resized = false;
    let position = -1;
    let shown = -1;
    let frame = 0;
    let visible = true;
    let lastActive = -1;

    const target = () => {
      const range = scrollRange(scroller, el);
      return Math.max(
        0,
        Math.min(LAST, ((window.scrollY - scroller.offsetTop) / range) * LAST)
      );
    };

    const render = (time: number) => {
      frame = requestAnimationFrame(render);
      if (!visible) return;
      if (resized) {
        view = fitCanvas(el);
        resized = false;
        shown = -1;
      }
      if (!view.ctx) return;
      const { ctx, width } = view;
      const height = clear.offsetHeight;

      const goal = target();
      // Long jumps would otherwise spin past every stop in between
      if (position < 0 || reduce || Math.abs(goal - position) > 4)
        position = goal;
      else position += (goal - position) * 0.14;

      const nextActive = Math.round(goal);
      if (nextActive !== lastActive) {
        lastActive = nextActive;
        setActive(nextActive);
      }

      // At rest on a stop nothing moves except the pulse, so half rate is enough
      if (Math.abs(position - shown) < 0.0005 && time % 33 > 17) return;
      shown = position;

      const idleLon = reduce ? -40 : -40 + (time / 1000) * 4;
      const cam = cameraAt(position, idleLon);
      const wide = width > 820;
      const small = Math.min(width, height);
      const rest = wide ? height * 0.4 : small * 0.44;
      const close = wide ? height * 0.98 : small * 0.95;
      const arrive = Math.max(0, Math.min(1, position / 0.8));

      const arcs: GlobeArc[] = [];
      const pins: GlobePin[] = [];
      const done = position >= 1 ? cam.leg : 0;
      for (let i = 1; i < trips.length; i++) {
        const passed = i < done || (i === done && cam.t > 0);
        const intro = position < 1;
        if (!passed && !intro) continue;
        const current = i === done;
        arcs.push({
          from: trips[i - 1].coords,
          to: trips[i].coords,
          until: current ? cam.t : 1,
          color: current
            ? trips[i].accent
            : intro
              ? `rgba(255,255,255,${0.34 * (1 - arrive)})`
              : 'rgba(255,255,255,0.2)',
          width: current ? 2.5 : 1.2,
          plane: current && cam.t > 0.01 && cam.t < 0.99,
        });
      }
      const here = Math.round(position) - 1;
      trips.forEach((trip, i) => {
        const isHere = i === here;
        const pulse = reduce ? 0.4 : (time % 2000) / 2000;
        for (const at of [trip.coords, ...(isHere ? (trip.also ?? []) : [])]) {
          pins.push({
            at,
            size: isHere ? 7 : 2.6,
            color: isHere ? trip.accent : 'rgba(255,255,255,0.75)',
            ring: isHere && at === trip.coords ? pulse : undefined,
          });
        }
      });

      drawGlobe(ctx, width, view.height, {
        center: cam.center,
        radius: mix(rest, close, cam.zoom),
        x: wide ? mix(width * 0.68, width * 0.4, arrive) : width / 2,
        y: wide
          ? mix(height * 0.5, height * 0.4, arrive)
          : mix(height * 0.34, height * 0.18, arrive),
        sphere: ['#1b2f33', '#0b1417'],
        land: 'rgba(180,205,205,0.42)',
        been: '#f3f1ea',
        border: 'rgba(243,241,234,0.4)',
        halo: 'rgba(120,190,200,0.16)',
        arcs,
        pins,
      });

      if (odometer.current) {
        const i = Math.max(0, Math.min(LAST - 1, cam.leg - 1));
        const next = kmAtStop[Math.min(LAST - 1, i + 1)];
        const km = cam.leg === 0 ? 0 : mix(kmAtStop[i], next, cam.t);
        odometer.current.textContent = formatNumber(km);
      }
    };

    const resize = new ResizeObserver(() => {
      resized = true;
    });
    resize.observe(el);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    watch.observe(el);
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
    };
  }, []);

  useEffect(() => {
    if (active === 0) return;
    const url = `${window.location.pathname}#${trips[active - 1].slug}`;
    const timer = setTimeout(() => {
      // Next's patched replaceState throws on entries it didn't create
      if (window.history.state)
        window.history.replaceState(window.history.state, '', url);
    }, 250);
    return () => clearTimeout(timer);
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = track.current;
      if (!el || e.metaKey || e.ctrlKey || e.altKey) return;
      if (
        window.scrollY >
        el.offsetTop + el.offsetHeight - window.innerHeight / 2
      )
        return;
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      setPlaying(false);
      goTo(active + (e.key === 'ArrowRight' ? 1 : -1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, goTo]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => {
        if (active >= LAST) setPlaying(false);
        else goTo(active + 1);
      },
      active === 0 ? 100 : AUTOPLAY_MS
    );
    const stop = () => setPlaying(false);
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchmove', stop, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchmove', stop);
    };
  }, [playing, active, goTo]);

  const accent = active > 0 ? trips[active - 1].accent : '#f3f1ea';

  return (
    <section
      ref={track}
      className={styles.track}
      style={{ '--stops': LAST, '--accent': accent } as CSSProperties}
      aria-label='Travel map'
    >
      <div className={styles.stage}>
        <canvas ref={canvas} className={styles.globe} aria-hidden='true' />

        <div ref={front} className={styles.front}>
          <div
            className={styles.intro}
            data-on={active === 0}
            {...inertUnless(active === 0)}
          >
            <h1>
              Travels
              <br />
              since 2022
            </h1>
            <p>
              {trips.length} stops, the ones I have photos to show for. Scroll
              to fly from one to the next.
            </p>
            <div className={styles.introActions}>
              <button
                type='button'
                className={styles.primary}
                onClick={() => setPlaying(true)}
              >
                Fly the route
              </button>
              <Link href='/blog/photos'>Browse the photos</Link>
            </div>
          </div>

          {trips.map((trip, i) => {
            const offset = active - 1 - i;
            if (Math.abs(offset) > 1) return null;
            return (
              <article
                key={trip.slug}
                className={styles.stop}
                data-state={
                  offset === 0 ? 'here' : offset > 0 ? 'left' : 'ahead'
                }
                style={{ '--accent': trip.accent } as CSSProperties}
                {...inertUnless(offset === 0)}
              >
                <div className={styles.pile}>
                  {trip.pile.map((name, n) => {
                    const p = photo(trip.slug, name);
                    return (
                      <Link
                        key={name}
                        href={`/blog/${trip.slug}`}
                        className={styles.print}
                        data-n={n}
                        tabIndex={-1}
                        style={{ '--ratio': p.ratio } as CSSProperties}
                      >
                        <Img
                          photo={p}
                          sizes='(max-width: 820px) 45vw, 26vw'
                          eager
                        />
                      </Link>
                    );
                  })}
                </div>
                <div className={styles.label}>
                  <p className={styles.when}>
                    {formatMonth(trip.date)}
                    <span>{formatCoords(trip.coords)}</span>
                  </p>
                  <h2 data-long={trip.place.length > 11}>{trip.place}</h2>
                  {trip.place !== trip.country && (
                    <p className={styles.country}>{trip.country}</p>
                  )}
                  <p className={styles.line}>{trip.line}</p>
                  <div className={styles.enter}>
                    <Link
                      href={`/blog/${trip.slug}`}
                      className={styles.primary}
                    >
                      Open {photosOf(trip.slug).length} photos
                    </Link>
                    {trip.fact && (
                      <p>
                        <strong>{trip.fact.value}</strong> {trip.fact.label}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          <div className={styles.dock} data-on={active > 0}>
            <div className={styles.controls}>
              <button
                type='button'
                onClick={() => goTo(active - 1)}
                aria-label='Previous stop'
              >
                ←
              </button>
              <button
                type='button'
                onClick={() => setPlaying((v) => !v)}
                aria-label={playing ? 'Pause' : 'Play the route'}
              >
                {playing ? '❚❚' : '►'}
              </button>
              <button
                type='button'
                onClick={() => goTo(active + 1)}
                disabled={active >= LAST}
                aria-label='Next stop'
              >
                →
              </button>
            </div>
            <nav className={styles.timeline} aria-label='Stops'>
              {trips.map((trip, i) => {
                const year = trip.date.slice(0, 4);
                const isNewYear = year !== trips[i - 1]?.date.slice(0, 4);
                return (
                  <button
                    key={trip.slug}
                    type='button'
                    data-year={isNewYear ? year : undefined}
                    data-name={trip.place}
                    data-side={i > LAST / 2 ? 'right' : 'left'}
                    aria-label={`${trip.place}, ${formatMonth(trip.date)}`}
                    aria-current={active - 1 === i}
                    data-past={active - 1 > i}
                    onClick={() => {
                      setPlaying(false);
                      goTo(i + 1, Math.abs(i + 1 - active) > 3);
                    }}
                  />
                );
              })}
            </nav>
            <p className={styles.odometer}>
              <span ref={odometer}>0</span> km
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
