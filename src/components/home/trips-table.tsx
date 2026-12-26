'use client';

import { useState } from 'react';
import styles from './zite-work.module.css';

export interface TripRow {
  id: string;
  trip: string;
  country: string;
  photos: number;
}
type Column = 'trip' | 'country' | 'photos' | 'roll';

const roll = (row: TripRow) => (row.photos > 20 ? 'Long' : 'Short');
const valueOf = (row: TripRow, column: Column) =>
  column === 'roll' ? roll(row) : row[column];

const columns: { id: Column; label: string; glyph: string }[] = [
  { id: 'trip', label: 'Trip', glyph: 'T' },
  { id: 'country', label: 'Country', glyph: '↗' },
  { id: 'photos', label: 'Photos', glyph: '#' },
  { id: 'roll', label: 'Roll', glyph: 'ƒ' },
];

export function TripsTable({ initial }: { initial: TripRow[] }) {
  const [{ past, rows, future }, setHistory] = useState({
    past: [] as TripRow[][],
    rows: initial,
    future: [] as TripRow[][],
  });
  const [sort, setSort] = useState<{ by: Column; down: boolean } | null>(null);

  const edit = (id: string, change: Partial<TripRow>) =>
    setHistory((h) => ({
      past: [...h.past, h.rows],
      rows: h.rows.map((row) => (row.id === id ? { ...row, ...change } : row)),
      future: [],
    }));
  const undo = () =>
    setHistory((h) => ({
      past: h.past.slice(0, -1),
      rows: h.past[h.past.length - 1],
      future: [h.rows, ...h.future],
    }));
  const redo = () =>
    setHistory((h) => ({
      past: [...h.past, h.rows],
      rows: h.future[0],
      future: h.future.slice(1),
    }));

  const countries = Array.from(new Set(initial.map((row) => row.country)));
  const shown = sort
    ? [...rows].sort((a, b) => {
        const [x, y] = [valueOf(a, sort.by), valueOf(b, sort.by)];
        const order =
          typeof x === 'number' && typeof y === 'number'
            ? x - y
            : String(x).localeCompare(String(y));
        return sort.down ? -order : order;
      })
    : rows;

  return (
    <div className={styles.window}>
      <div className={styles.bar}>
        <img src='/zite/postgres.svg' alt='' />
        <strong>Trips</strong>
        <span className={styles.barEnd}>
          <button type='button' onClick={undo} disabled={!past.length}>
            Undo
          </button>
          <button type='button' onClick={redo} disabled={!future.length}>
            Redo
          </button>
        </span>
      </div>
      <p className={styles.formula}>
        <b>Roll</b> = IF(Photos &gt; 20, “Long”, “Short”)
      </p>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map(({ id, label, glyph }) => (
              <th
                key={id}
                aria-sort={
                  sort?.by !== id
                    ? 'none'
                    : sort.down
                      ? 'descending'
                      : 'ascending'
                }
              >
                <button
                  type='button'
                  onClick={() =>
                    setSort((s) => ({ by: id, down: s?.by === id && !s.down }))
                  }
                >
                  <i aria-hidden='true'>{glyph}</i>
                  {label}
                  {sort?.by === id && (
                    <span aria-hidden='true'>{sort.down ? '↓' : '↑'}</span>
                  )}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((row) => (
            <tr key={row.id}>
              <td>
                <input
                  key={row.trip}
                  defaultValue={row.trip}
                  aria-label='Trip'
                  onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                  onBlur={(e) => {
                    const trip = e.target.value.trim();
                    if (!trip) e.target.value = row.trip;
                    else if (trip !== row.trip) edit(row.id, { trip });
                  }}
                />
              </td>
              <td>
                <select
                  value={row.country}
                  aria-label={`Country for ${row.trip}`}
                  onChange={(e) => edit(row.id, { country: e.target.value })}
                >
                  {countries.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </td>
              <td>
                <input
                  key={row.photos}
                  defaultValue={row.photos}
                  inputMode='numeric'
                  aria-label={`Photos from ${row.trip}`}
                  onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                  onBlur={(e) => {
                    const text = e.target.value.trim();
                    if (!/^\d{1,5}$/.test(text))
                      e.target.value = String(row.photos);
                    else if (Number(text) !== row.photos)
                      edit(row.id, { photos: Number(text) });
                  }}
                />
              </td>
              <td>
                <span className={styles.chip} data-tone={roll(row)}>
                  {roll(row)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={2}>{rows.length} records</td>
            <td colSpan={2}>
              Sum {rows.reduce((sum, row) => sum + row.photos, 0)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
