import globe from '@/data/globe.json';
import { LatLon, along, toVec } from './geo';

const RAD = Math.PI / 180;

const pack = (flat: number[]) => {
  const out = new Float32Array((flat.length / 2) * 3);
  for (let i = 0, j = 0; i < flat.length; i += 2, j += 3) {
    out.set(toVec([flat[i + 1], flat[i]]), j);
  }
  return out;
};

let geometry: {
  land: Float32Array;
  been: Float32Array;
  borders: Float32Array[];
} | null = null;

const getGeometry = () =>
  (geometry ??= {
    land: pack(globe.land),
    been: pack(globe.been),
    borders: globe.borders.map(pack),
  });

export interface GlobePin {
  at: LatLon;
  size: number;
  color: string;
  ring?: number;
}

export interface GlobeArc {
  from: LatLon;
  to: LatLon;
  /** Fraction of the arc drawn */
  until: number;
  color: string;
  width: number;
  plane?: boolean;
}

export interface GlobeView {
  center: LatLon;
  radius: number;
  x: number;
  y: number;
  sphere: [inner: string, outer: string];
  land: string;
  been: string;
  border: string;
  halo: string;
  pins: GlobePin[];
  arcs: GlobeArc[];
}

export function projector(
  view: Pick<GlobeView, 'center' | 'radius' | 'x' | 'y'>
) {
  const lat = view.center[0] * RAD;
  const lon = view.center[1] * RAD;
  const cl = Math.cos(lon);
  const sl = Math.sin(lon);
  const cp = Math.cos(lat);
  const sp = Math.sin(lat);
  /** Writes screen x, y and depth (>0 faces the viewer) into out */
  return (
    x: number,
    y: number,
    z: number,
    out: [number, number, number],
    lift = 1
  ) => {
    const forward = x * cl + y * sl;
    out[0] = view.x + view.radius * lift * (y * cl - x * sl);
    out[1] = view.y - view.radius * lift * (z * cp - forward * sp);
    out[2] = z * sp + forward * cp;
    return out;
  };
}

export function drawGlobe(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  view: GlobeView
) {
  const { land, been, borders } = getGeometry();
  const { x, y, radius } = view;
  const project = projector(view);
  const p: [number, number, number] = [0, 0, 0];

  ctx.clearRect(0, 0, width, height);

  const halo = ctx.createRadialGradient(
    x,
    y,
    radius * 0.96,
    x,
    y,
    radius * 1.16
  );
  halo.addColorStop(0, view.halo);
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  const sphere = ctx.createRadialGradient(
    x - radius * 0.35,
    y - radius * 0.45,
    radius * 0.1,
    x,
    y,
    radius
  );
  sphere.addColorStop(0, view.sphere[0]);
  sphere.addColorStop(1, view.sphere[1]);
  ctx.fillStyle = sphere;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  const dots = (points: Float32Array, color: string, size: number) => {
    ctx.fillStyle = color;
    for (let i = 0; i < points.length; i += 3) {
      project(points[i], points[i + 1], points[i + 2], p);
      if (p[2] < 0.04 || p[0] < 0 || p[1] < 0 || p[0] > width || p[1] > height)
        continue;
      ctx.globalAlpha = Math.min(1, 0.25 + p[2]);
      const s = size * (0.55 + 0.45 * p[2]);
      ctx.beginPath();
      ctx.arc(p[0], p[1], s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  const dot = 0.55 + radius * 0.0024;
  dots(land, view.land, dot);
  dots(been, view.been, dot * 1.15);

  ctx.strokeStyle = view.border;
  ctx.fillStyle = 'rgba(243,241,234,0.055)';
  ctx.lineWidth = 1;
  for (const ring of borders) {
    let pen = false;
    let whole = true;
    ctx.beginPath();
    for (let i = 0; i < ring.length; i += 3) {
      project(ring[i], ring[i + 1], ring[i + 2], p);
      if (p[2] < 0.02) {
        pen = false;
        whole = false;
        continue;
      }
      if (pen) ctx.lineTo(p[0], p[1]);
      else ctx.moveTo(p[0], p[1]);
      pen = true;
    }
    // A country cut by the horizon can't be closed into a sensible shape
    if (whole) ctx.fill();
    ctx.stroke();
  }

  for (const arc of view.arcs) drawArc(ctx, arc, project, radius);

  for (const pin of view.pins) {
    const v = toVec(pin.at);
    project(v[0], v[1], v[2], p);
    if (p[2] < 0.02) continue;
    if (pin.ring) {
      ctx.strokeStyle = pin.color;
      ctx.globalAlpha = 1 - pin.ring;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p[0], p[1], pin.size + pin.ring * 26, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = pin.color;
    ctx.beginPath();
    ctx.arc(p[0], p[1], pin.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawArc(
  ctx: CanvasRenderingContext2D,
  arc: GlobeArc,
  project: ReturnType<typeof projector>,
  radius: number
) {
  const a = toVec(arc.from);
  const b = toVec(arc.to);
  const span = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const steps = Math.max(8, Math.ceil(span * 40));
  const p: [number, number, number] = [0, 0, 0];
  const point = (t: number) => {
    const v = toVec(along(arc.from, arc.to, t));
    return project(
      v[0],
      v[1],
      v[2],
      p,
      1 + Math.sin(Math.PI * t) * span * 0.09
    );
  };

  ctx.strokeStyle = arc.color;
  ctx.lineWidth = arc.width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  let pen = false;
  for (let i = 0; i <= steps; i++) {
    point((i / steps) * arc.until);
    if (p[2] < 0) {
      pen = false;
      continue;
    }
    if (pen) ctx.lineTo(p[0], p[1]);
    else ctx.moveTo(p[0], p[1]);
    pen = true;
  }
  ctx.stroke();

  if (!arc.plane) return;
  point(Math.max(0, arc.until - 0.02));
  const [px, py] = p;
  point(arc.until);
  if (p[2] < 0) return;
  const s = Math.max(9, radius * 0.02);
  ctx.save();
  ctx.translate(p[0], p[1]);
  ctx.rotate(Math.atan2(p[1] - py, p[0] - px));
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.moveTo(s, 0);
  ctx.lineTo(-s * 0.7, s * 0.65);
  ctx.lineTo(-s * 0.35, 0);
  ctx.lineTo(-s * 0.7, -s * 0.65);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Sizes the canvas for the display and returns a context in CSS pixels.
 * This also blanks it, so only call it right before drawing.
 */
export function fitCanvas(canvas: HTMLCanvasElement) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const { clientWidth: width, clientHeight: height } = canvas;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}
