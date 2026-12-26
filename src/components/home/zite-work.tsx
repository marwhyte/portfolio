'use client';

import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';
import { TripRow, TripsTable } from './trips-table';
import styles from './zite-work.module.css';

const PHONE = '(max-width: 820px)';

const centreIn = (list: HTMLElement | null, item?: HTMLElement | null) => {
  if (!list || !item) return;
  list.scrollTo({
    left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth',
  });
};

const step = (i: number) => ({ '--i': i }) as CSSProperties;

const services = [
  ['stripe', 'Stripe'],
  ['slack', 'Slack'],
  ['notion', 'Notion'],
  ['hubspot', 'HubSpot'],
  ['gmail', 'Gmail'],
  ['quickbooks', 'QuickBooks'],
  ['teams', 'Microsoft Teams'],
  ['sheets', 'Google Sheets'],
  ['salesforce', 'Salesforce'],
  ['openai', 'OpenAI'],
  ['outlook', 'Outlook'],
  ['twilio', 'Twilio'],
  ['airtable', 'Airtable'],
  ['analytics', 'Google Analytics'],
  ['shopify', 'Shopify'],
  ['linear', 'Linear'],
  ['drive', 'Google Drive'],
  ['claude', 'Anthropic'],
  ['discord', 'Discord'],
  ['calendar', 'Google Calendar'],
  ['asana', 'Asana'],
  ['dropbox', 'Dropbox'],
  ['zoom', 'Zoom'],
  ['intercom', 'Intercom'],
  ['pipedrive', 'Pipedrive'],
  ['resend', 'Resend'],
  ['onedrive', 'OneDrive'],
  ['postgres', 'Postgres'],
];

function Integrations() {
  return (
    <ul className={styles.wall}>
      {services.map(([icon, name], i) => (
        // The stride scatters the lit tiles instead of sweeping along a row
        <li key={icon} style={step((i * 11) % services.length)}>
          <img src={`/zite/${icon}.svg`} alt={name} title={name} />
        </li>
      ))}
    </ul>
  );
}

const run = [
  { icon: 'zite', kind: 'When', title: 'A client signs' },
  { icon: 'stripe', kind: 'Then', title: 'Send the invoice' },
  { icon: 'claude', kind: 'Then', title: 'Write a welcome note' },
  { icon: 'gmail', kind: 'Then', title: 'Email it to them' },
];

function Automation() {
  return (
    <ol className={styles.flow}>
      {run.map(({ icon, kind, title }, i) => (
        <li key={title} style={step(i)}>
          <img src={`/zite/${icon}.svg`} alt='' />
          <p>
            <small>{kind}</small>
            {title}
          </p>
          <span aria-hidden='true'>✓</span>
        </li>
      ))}
    </ol>
  );
}

function Assistant() {
  return (
    <>
      <div className={styles.agents}>
        <img src='/zite/openai.svg' alt='ChatGPT' />
        <img src='/zite/claude.svg' alt='Claude' />
      </div>
      <div className={`${styles.window} ${styles.chat}`}>
        <p style={step(0)}>Build a client portal in Zite</p>
        <ul>
          {['Connected to Zite', 'Read the Clients table', 'Built the app'].map(
            (line, i) => (
              <li key={line} style={step(i + 1)}>
                <span aria-hidden='true'>✓</span>
                {line}
              </li>
            )
          )}
        </ul>
        <div style={step(4)}>
          <img src='/zite/zite.svg' alt='' />
          <strong>Client portal</strong>
          <b className={styles.chip} data-tone='Long'>
            Published
          </b>
        </div>
      </div>
    </>
  );
}

export function ZiteWork({ trips }: { trips: TripRow[] }) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<number[]>([]);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const deck = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLUListElement>(null);

  const chapters: {
    title: string;
    tab: string;
    text: string;
    href: string;
    link: string;
    tone: string;
    visual: ReactNode;
  }[] = [
    {
      title: 'The database',
      tab: 'Database',
      text: 'I built the Zite Database: a spreadsheet to look at, Postgres underneath. Linked records, lookups, formulas, undo. This small one works, so change something.',
      href: 'https://www.zite.com/database',
      link: 'Zite Database',
      tone: 'yellow',
      visual: <TripsTable initial={trips} />,
    },
    {
      title: 'Integrations',
      tab: 'Integrations',
      text: 'Connecting Zite to the tools teams already use, from Stripe and Notion to Slack, HubSpot and the Microsoft suite.',
      href: 'https://www.zite.com/integrations',
      link: 'See them all',
      tone: 'blue',
      visual: <Integrations />,
    },
    {
      title: 'Automations',
      tab: 'Automations',
      text: 'Work that runs without you: on a schedule, from a webhook, or when your data changes.',
      href: 'https://www.zite.com/automations',
      link: 'Zite Automations',
      tone: 'orange',
      visual: <Automation />,
    },
    {
      title: 'Building from Claude and ChatGPT',
      tab: 'Claude and ChatGPT',
      text: 'An MCP server that lets the assistant you already use create, edit and publish Zite apps.',
      href: 'https://developers.zite.com/mcp/build-tools',
      link: 'Read the docs',
      tone: 'yellow',
      visual: <Assistant />,
    },
  ];

  useEffect(() => {
    const indexOf = (el: Element) => panels.current.indexOf(el as HTMLElement);
    const phone = matchMedia(PHONE);
    let centre: IntersectionObserver | undefined;
    // Phones swipe sideways through the panels, wider screens scroll down them
    const watchCentre = () => {
      centre?.disconnect();
      centre = new IntersectionObserver(
        (entries) =>
          entries.forEach(
            (e) => e.isIntersecting && setActive(indexOf(e.target))
          ),
        phone.matches
          ? { root: deck.current, rootMargin: '0px -50%' }
          : { rootMargin: '-50% 0px' }
      );
      panels.current.forEach((el) => el && centre?.observe(el));
    };
    watchCentre();
    phone.addEventListener('change', watchCentre);
    const arrival = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          setSeen((s) => [...s, indexOf(e.target)]);
          arrival.unobserve(e.target);
        }),
      { threshold: 0.35 }
    );
    panels.current.forEach((el) => el && arrival.observe(el));
    return () => {
      phone.removeEventListener('change', watchCentre);
      centre?.disconnect();
      arrival.disconnect();
    };
  }, []);

  useEffect(() => {
    if (matchMedia(PHONE).matches)
      centreIn(tabs.current, tabs.current?.children[active] as HTMLElement);
  }, [active]);

  const goTo = (i: number) => {
    if (matchMedia(PHONE).matches) centreIn(deck.current, panels.current[i]);
    else
      panels.current[i]?.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'center',
      });
  };

  return (
    <div className={styles.story}>
      <div className={styles.rail}>
        <h3>Things I’ve worked on there</h3>
        <ul ref={tabs}>
          {chapters.map(({ title, tab, text, href, link }, i) => (
            <li key={title} data-on={active === i}>
              <button
                type='button'
                aria-current={active === i}
                onClick={() => goTo(i)}
              >
                <span className={styles.wide}>{title}</span>
                <span className={styles.narrow}>{tab}</span>
              </button>
              {active === i && (
                <div>
                  <p>{text}</p>
                  <a href={href}>{link} →</a>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div ref={deck} className={styles.panels}>
        {chapters.map(({ title, text, href, link, tone, visual }, i) => (
          <article
            key={title}
            ref={(el) => {
              panels.current[i] = el;
            }}
            data-active={active === i}
          >
            <header>
              <h4>{title}</h4>
              <p>{text}</p>
              <a href={href}>{link} →</a>
            </header>
            <div
              className={styles.stage}
              data-tone={tone}
              data-seen={seen.includes(i)}
            >
              {visual}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
