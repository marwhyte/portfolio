import type { Metadata } from 'next';
import { PhotoWall } from '@/components/travel/photo-wall';
import styles from '../blog.module.css';

export const metadata: Metadata = {
  title: 'Photos',
  description: 'Photos from places I’ve been since 2022.',
};

export default function Photos() {
  return (
    <div className={styles.wall}>
      <h1>Photos</h1>
      <PhotoWall />
    </div>
  );
}
