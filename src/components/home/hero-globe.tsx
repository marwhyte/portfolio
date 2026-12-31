'use client';

import { useEffect, useRef } from 'react';
import { trips } from '@/data/trips';
import { drawGlobe, fitCanvas } from '@/lib/globe';

/** The route, turning slowly. Drag to spin it. */
export function HeroGlobe({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let view = fitCanvas(el);
    let resized = false;
    let frame = 0;
    let visible = true;
    let lon = -70;
    let lat = 10;
    let speed = reduce ? 0 : 0.06;
    let drag: { x: number; y: number } | null = null;

    const arcs = trips.slice(1).map((trip, i) => ({
      from: trips[i].coords,
      to: trip.coords,
      until: 1,
      color: 'rgba(255,122,84,0.85)',
      width: 1.4,
    }));
    const pins = trips.map((trip) => ({
      at: trip.coords,
      size: 3,
      color: '#fff',
    }));

    const render = () => {
      frame = requestAnimationFrame(render);
      if (!visible) return;
      if (resized) {
        view = fitCanvas(el);
        resized = false;
      }
      if (!view.ctx) return;
      if (!drag) {
        lon += speed;
        speed += ((reduce ? 0 : 0.06) - speed) * 0.03;
      }
      const { ctx, width, height } = view;
      drawGlobe(ctx, width, height, {
        center: [lat, ((((lon + 180) % 360) + 360) % 360) - 180],
        radius: Math.min(width, height) * 0.43,
        x: width / 2,
        y: height / 2,
        sphere: ['#1d3439', '#0b1417'],
        land: 'rgba(180,205,205,0.42)',
        been: '#f3f1ea',
        border: 'rgba(243,241,234,0.28)',
        halo: 'rgba(110,170,180,0.2)',
        arcs,
        pins,
      });
    };

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const by = (e.clientX - drag.x) * 0.25;
      lon -= by;
      speed = -by;
      lat = Math.max(-60, Math.min(60, lat + (e.clientY - drag.y) * 0.2));
      drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => (drag = null);

    const resize = new ResizeObserver(() => {
      resized = true;
    });
    resize.observe(el);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    watch.observe(el);
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      className={className}
      role='img'
      aria-label={`A globe with ${trips.length} stops and the route between them`}
    />
  );
}
