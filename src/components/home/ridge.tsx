'use client';

import { PointerEvent, useRef, useState } from 'react';
import type { Activity } from '@/lib/github';
import styles from './ridge.module.css';

const W = 1000;
const H = 260;

const formatWeek = (start: string) => {
  const [y, m, d] = start.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  });
};

export function Ridge({ activity }: { activity: Activity }) {
  const { weeks, total } = activity;
  const peak = weeks.reduce(
    (best, week, i) => (week.count > weeks[best].count ? i : best),
    0
  );
  const [at, setAt] = useState(peak);
  const plot = useRef<HTMLDivElement>(null);
  const max = Math.max(1, weeks[peak].count);

  const x = (i: number) => (i / (weeks.length - 1)) * W;
  const y = (count: number) => H - (count / max) * (H - 12);
  const line = weeks.map((w, i) => `${x(i)},${y(w.count)}`).join(' L');

  const track = (e: PointerEvent) => {
    const box = plot.current?.getBoundingClientRect();
    if (!box) return;
    const t = (e.clientX - box.left) / box.width;
    setAt(
      Math.max(
        0,
        Math.min(weeks.length - 1, Math.round(t * (weeks.length - 1)))
      )
    );
  };

  const week = weeks[at];
  return (
    <div className={styles.ridge}>
      <p className={styles.total}>
        <strong>{total.toLocaleString('en-US')}</strong> contributions in the
        last year
      </p>
      <div
        ref={plot}
        className={styles.plot}
        onPointerMove={track}
        onPointerDown={track}
        onPointerLeave={() => setAt(peak)}
        role='img'
        aria-label={`Weekly GitHub contributions over the last year. The busiest week had ${weeks[peak].count}.`}
      >
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio='none'>
          <path className={styles.ground} d={`M0,${H} L${line} L${W},${H} Z`} />
          <path
            className={styles.edge}
            d={`M${line}`}
            vectorEffect='non-scaling-stroke'
          />
        </svg>
        <span
          className={styles.marker}
          data-side={at > weeks.length * 0.7 ? 'left' : 'right'}
          style={{
            left: `${(x(at) / W) * 100}%`,
            top: `${(y(week.count) / H) * 100}%`,
          }}
        >
          <span>
            <b>{week.count}</b>{' '}
            {at === peak ? 'at the summit, week of' : 'in the week of'}{' '}
            {formatWeek(week.start)}
          </span>
        </span>
      </div>
    </div>
  );
}
