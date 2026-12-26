'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './footer.module.css';

const Footer = () => {
  const inTravels = usePathname()?.startsWith('/blog');

  return (
    <footer className={`${styles.footer} ${inTravels ? 'night' : ''}`}>
      <p>Marco Whyte</p>
      <nav aria-label='Footer'>
        <a href='https://github.com/marwhyte'>GitHub</a>
        <a href='https://www.linkedin.com/in/marco-whyte/'>LinkedIn</a>
        <Link href='/blog'>Travels</Link>
        <a href='https://github.com/marwhyte/portfolio'>Source</a>
      </nav>
    </footer>
  );
};

export default Footer;
