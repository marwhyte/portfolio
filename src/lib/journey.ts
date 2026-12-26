import { trips } from '@/data/trips';
import { distanceKm } from './geo';

/** Straight-line kilometres along the route on arrival at each stop */
export const kmAtStop = trips.reduce<number[]>((acc, trip, i) => {
  const previous = trips[i - 1];
  acc.push(
    previous ? acc[i - 1] + distanceKm(previous.coords, trip.coords) : 0
  );
  return acc;
}, []);

export const formatNumber = (n: number) =>
  Math.round(n).toLocaleString('en-US');

export const formatMonth = (date: string) => {
  const [year, month] = date.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
};
