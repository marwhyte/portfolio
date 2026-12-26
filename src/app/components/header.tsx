'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import DarkModeToggle from './dark-mode-toggle';
import styles from './header.module.css';

const Header = () => {
  const path = usePathname();
  const inTravels = path?.startsWith('/blog');
  const inPhotos = path === '/blog/photos';

  return (
    <header
      className={`${styles.header} ${inTravels ? 'night' : ''}`}
      data-over={inTravels}
    >
      <Link href='/' className={styles.name}>
        Marco Whyte
      </Link>
      <nav aria-label='Global'>
        <Link href='/#work'>Work</Link>
        <Link
          href='/blog'
          aria-current={inTravels && !inPhotos ? 'page' : undefined}
        >
          Travels
        </Link>
        {inTravels && (
          <Link
            href='/blog/photos'
            aria-current={inPhotos ? 'page' : undefined}
          >
            Photos
          </Link>
        )}
        {!inTravels && <DarkModeToggle />}
      </nav>
    </header>
  );
};

export default Header;
