'use client';

import { CSSProperties, PointerEvent, useRef, useState } from 'react';
import { photo } from '@/lib/photos';
import { Img } from './img';
import styles from './elevation.module.css';

const W = 1000;
const H = 300;
const LOW = 1700;
const HIGH = 4800;
const TOTAL_KM = 86;

// Altitudes and day distances come from the post where it gives them (4,100 m
// start, 4,600 m pass, 2,000 m low point, 12 km and 26 km days). The rest is
// interpolated, which is why the caption calls it a sketch.
const profile: [km: number, metres: number][] = [
  [0, 4100],
  [6, 3950],
  [10.4, 3900],
  [12, 4200],
  [13.6, 3900],
  [18, 4180],
  [23, 4600],
  [28, 3900],
  [34, 3200],
  [38, 2900],
  [48, 2500],
  [56, 2150],
  [62, 2700],
  [68, 2250],
  [76, 2000],
  [82, 2060],
  [86, 2430],
];

const moments = [
  {
    km: 0,
    img: 'beginning-hike.png',
    title: 'Day 1, setting off',
    text: '4,100 m',
  },
  {
    km: 12,
    img: 'me-humantay.png',
    title: 'Day 1, Humantay Lake',
    text: '50 minutes, straight up',
  },
  {
    km: 19.5,
    img: 'seven-snakes.png',
    title: 'Day 2, the 7 Snakes',
    text: 'Also known as the Gringo Killer',
  },
  {
    km: 23,
    img: 'me-salkantay-mountain.png',
    title: 'Day 2, the pass',
    text: '4,600 m, the top',
  },
  {
    km: 36,
    img: 'rain-forest.png',
    title: 'Day 2, later',
    text: 'Rainforest, pouring',
  },
  {
    km: 48,
    img: 'making-coffee.png',
    title: 'Day 3, coffee',
    text: 'Ground with a rock',
  },
  {
    km: 62,
    img: 'mountain-view.png',
    title: 'Day 4, one more climb',
    text: 'First sight of Machu Picchu',
  },
  {
    km: 76,
    img: 'sunset.png',
    title: 'Day 4, Aguas Calientes',
    text: '2,000 m, the low point',
  },
  {
    km: 86,
    img: 'me-machu-picchu.png',
    title: 'Day 5, Machu Picchu',
    text: 'The clouds cleared',
  },
];

const px = (km: number) => (km / TOTAL_KM) * W;
const py = (m: number) => H - ((m - LOW) / (HIGH - LOW)) * H;

const altitudeAt = (km: number) => {
  const i = Math.max(
    1,
    profile.findIndex(([k]) => k >= km)
  );
  const [k0, m0] = profile[i - 1];
  const [k1, m1] = profile[i];
  return m0 + ((km - k0) / (k1 - k0)) * (m1 - m0);
};

const line = profile.map(([km, m]) => `${px(km)},${py(m)}`).join(' L');

export function Elevation() {
  const [at, setAt] = useState(3);
  const plot = useRef<HTMLDivElement>(null);
  const moment = moments[at];
  const along = moment.km / TOTAL_KM;

  const track = (e: PointerEvent) => {
    const box = plot.current?.getBoundingClientRect();
    if (!box) return;
    const km = ((e.clientX - box.left) / box.width) * TOTAL_KM;
    const nearest = moments.reduce(
      (best, m, i) =>
        Math.abs(m.km - km) < Math.abs(moments[best].km - km) ? i : best,
      0
    );
    setAt(nearest);
  };

  return (
    <section className={styles.trek} aria-label='The trek, by altitude'>
      <dl className={styles.stats}>
        {[
          ['5', 'days'],
          ['86', 'km'],
          ['35', 'hours of walking'],
          ['+2,300', 'm up'],
          ['−2,600', 'm down'],
        ].map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div
        className={styles.moment}
        data-side={along > 0.5 ? 'left' : 'right'}
        style={{ '--along': along } as CSSProperties}
      >
        <Img
          key={moment.img}
          photo={photo('salkantay-trek', moment.img)}
          sizes='(max-width: 820px) 90vw, 40vw'
        />
        <p aria-live='polite'>
          <strong>{moment.title}</strong>
          {moment.text}
        </p>
      </div>

      <div
        ref={plot}
        className={styles.plot}
        onPointerMove={track}
        onPointerDown={track}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio='none'
          aria-hidden='true'
        >
          <path className={styles.ground} d={`M0,${H} L${line} L${W},${H} Z`} />
          <path
            className={styles.edge}
            d={`M${line}`}
            vectorEffect='non-scaling-stroke'
          />
        </svg>
        {moments.map((m, i) => (
          <button
            key={m.km}
            type='button'
            aria-pressed={i === at}
            aria-label={m.title}
            onClick={() => setAt(i)}
            onFocus={() => setAt(i)}
            style={{
              left: `${(m.km / TOTAL_KM) * 100}%`,
              top: `${(py(altitudeAt(m.km)) / H) * 100}%`,
            }}
          />
        ))}
      </div>
      <p className={styles.note}>
        Move along the mountain. The profile is a sketch, not survey data.
      </p>
    </section>
  );
}
