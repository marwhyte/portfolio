import type { Metadata } from 'next';
import Link from 'next/link';
import { Atlas } from '@/components/travel/atlas';
import { Img } from '@/components/travel/img';
import { trips } from '@/data/trips';
import { formatMonth } from '@/lib/journey';
import { allPhotos, photo } from '@/lib/photos';
import styles from './blog.module.css';

export const metadata: Metadata = {
  title: 'Travels',
  description: 'Places I’ve been since 2022, photos first.',
};

export default function Blog() {
  return (
    <>
      <Atlas />
      <section className={styles.index}>
        <header>
          <h2>Pick a place</h2>
          <Link href='/blog/photos'>
            Or browse {allPhotos().length} photos at once
          </Link>
        </header>
        <ul>
          {[...trips].reverse().map((trip) => (
            <li key={trip.slug}>
              <Link href={`/blog/${trip.slug}`}>
                <Img
                  photo={photo(trip.slug, trip.cover)}
                  sizes='(max-width: 820px) 50vw, 25vw'
                />
                <strong>{trip.place}</strong>
                <span>{formatMonth(trip.date)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
