import { Source_Serif_4 } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import { HeroGlobe } from '@/components/home/hero-globe';
import { Ridge } from '@/components/home/ridge';
import { ZiteWork } from '@/components/home/zite-work';
import { Img } from '@/components/travel/img';
import { tripBySlug, trips } from '@/data/trips';
import { getActivity } from '@/lib/github';
import { allPhotos, photo, photosOf } from '@/lib/photos';
import styles from './home.module.css';

const serif = Source_Serif_4({
  subsets: ['latin'],
  weight: '500',
  variable: '--serif',
});

const tableRows = [
  'salkantay-trek',
  'songkran-bangkok',
  'uyuni',
  'ha-giang-loop',
  'death-road',
  'barcelona',
  'portugal',
].flatMap((slug) => {
  const trip = tripBySlug(slug);
  return trip
    ? {
        id: slug,
        trip: trip.place,
        country: trip.country,
        photos: photosOf(slug).length,
      }
    : [];
});

const roles = [
  {
    company: 'Zite',
    title: 'Staff Software Engineer',
    years: '2024 to now',
    logo: '/zite.png',
  },
  {
    company: 'Grayce',
    title: 'Software Engineer',
    years: '2020 to 2024',
    logo: '/grayce-logo.png',
  },
  {
    company: 'Connect Our Kids',
    title: 'Software Engineering Intern',
    years: '2020',
    logo: '/connect-our-kids-logo.png',
  },
  {
    company: 'ModernizeMe',
    title: 'Freelance Developer',
    years: '2018 to 2020',
    logo: '/modernize-me-logo.png',
  },
];

const repos = [
  {
    name: 'wand.email',
    href: 'https://github.com/marwhyte/wand.email',
    text: 'An email template builder. My main side project.',
  },
  {
    name: 'paseo-plugins',
    href: 'https://github.com/marwhyte/paseo-plugins',
    text: 'Plugins for the Paseo desktop app: a PR review dashboard, chat search and more. A fork I keep adding to.',
  },
  {
    name: 'portfolio',
    href: 'https://github.com/marwhyte/portfolio',
    text: 'This site. The globe is a canvas and some trigonometry, no map library.',
  },
];

const strip: [string, string][] = [
  ['uyuni', 'holding-hands.png'],
  ['salkantay-trek', 'humantay-lake.png'],
  ['friend-in-hanoi', 'man-on-bike.png'],
  ['koh-tao', 'scuba-ship-wreck.png'],
  ['guatemala', 'boys-sunrise.png'],
  ['portugal', 'tram-28.jpg'],
];

export default async function Home() {
  const activity = await getActivity();

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div>
          <h1>
            Marco{' '}
            <br />
            Whyte
          </h1>
          <p>
            Staff software engineer at <a href='https://www.zite.com'>Zite</a>,
            where I build the tools people use to make their own software. Some
            of it was written in Rio, Da Nang and Tamarindo.
          </p>
        </div>
        <figure>
          <HeroGlobe className={styles.globe} />
          <figcaption>
            <Link href='/blog#fly'>
              Fly between places I’ve been since 2022
            </Link>
          </figcaption>
        </figure>
      </section>

      <section id='work' className={`${styles.work} ${serif.variable}`}>
        <div className={styles.workIntro}>
          <h2>
            I work on{' '}
            <a href='https://www.zite.com'>
              Zite
              <svg viewBox='0 0 200 14' aria-hidden='true'>
                <path d='M4 10C60 3 130 3 196 6' />
              </svg>
            </a>
          </h2>
          <p>
            You describe the software your team needs. Zite builds the database,
            the app and the automations around it, then hosts and secures them.
          </p>
        </div>
        <ZiteWork trips={tableRows} />
        <a className={styles.also} href='https://www.fillout.com'>
          <img src='/zite/fillout.svg' alt='' />
          <h3>Fillout</h3>
          <p>
            The form builder Zite grew out of. Themes, translations and a good
            share of the everyday details.
          </p>
        </a>
      </section>

      <section id='github' className={styles.github}>
        <h2>On GitHub</h2>
        {activity && <Ridge activity={activity} />}
        <ul className={styles.repos}>
          {repos.map((repo) => (
            <li key={repo.name}>
              <a href={repo.href}>{repo.name}</a>
              <p>{repo.text}</p>
            </li>
          ))}
        </ul>
        <a className={styles.more} href='https://github.com/marwhyte'>
          github.com/marwhyte
        </a>
      </section>

      <section className={styles.career}>
        <h2>Where I’ve worked</h2>
        <ol>
          {roles.map((role) => (
            <li key={role.company}>
              <Image src={role.logo} alt='' width={40} height={40} />
              <strong>{role.company}</strong>
              <span>{role.title}</span>
              <time>{role.years}</time>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.away}>
        <div>
          <h2>Away from the keyboard</h2>
          <p>
            {allPhotos().length} photos, from a salt flat, a shipwreck and five
            days on foot to Machu Picchu.
          </p>
        </div>
        <div className={styles.strip}>
          {strip.map(([slug, name]) => {
            const p = photo(slug, name);
            return (
              <Link
                key={slug}
                href={`/blog/${slug}`}
                style={{ flexGrow: p.ratio, flexBasis: `${p.ratio * 12}rem` }}
              >
                <Img photo={p} sizes='(max-width: 820px) 80vw, 33vw' />
                <span>{trips.find((t) => t.slug === slug)?.place}</span>
              </Link>
            );
          })}
        </div>
        <Link className={styles.more} href='/blog'>
          See more places
        </Link>
      </section>
    </div>
  );
}
