export type LatLon = [lat: number, lon: number];
type Vec = [number, number, number];

const RAD = Math.PI / 180;
const EARTH_KM = 6371;

export const toVec = ([lat, lon]: LatLon): Vec => [
  Math.cos(lat * RAD) * Math.cos(lon * RAD),
  Math.cos(lat * RAD) * Math.sin(lon * RAD),
  Math.sin(lat * RAD),
];

const toLatLon = ([x, y, z]: Vec): LatLon => [
  Math.asin(Math.max(-1, Math.min(1, z))) / RAD,
  Math.atan2(y, x) / RAD,
];

const angle = (a: Vec, b: Vec) =>
  Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));

export const distanceKm = (a: LatLon, b: LatLon) =>
  angle(toVec(a), toVec(b)) * EARTH_KM;

/** Point at fraction t along the great circle from a to b */
export function along(a: LatLon, b: LatLon, t: number): LatLon {
  const va = toVec(a);
  const vb = toVec(b);
  const w = angle(va, vb);
  if (w < 1e-6) return a;
  const ka = Math.sin((1 - t) * w) / Math.sin(w);
  const kb = Math.sin(t * w) / Math.sin(w);
  return toLatLon([
    va[0] * ka + vb[0] * kb,
    va[1] * ka + vb[1] * kb,
    va[2] * ka + vb[2] * kb,
  ]);
}

export const formatCoords = ([lat, lon]: LatLon) =>
  `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`;
