'use client';

import { useSelectedLayoutSegments } from 'next/navigation';
import { ReactNode, useEffect, useRef } from 'react';
import { Story } from '@/components/travel/story';
import { tripBySlug } from '@/data/trips';
import { createView } from '../serverActions';

export function PostFrame({ children }: { children: ReactNode }) {
  const slug = useSelectedLayoutSegments().at(-1) ?? '';
  const counted = useRef('');

  useEffect(() => {
    if (!slug || counted.current === slug) return;
    counted.current = slug;
    createView(slug).catch(() => {});
  }, [slug]);

  const trip = tripBySlug(slug);
  if (trip) {
    return (
      <Story key={slug} trip={trip}>
        {children}
      </Story>
    );
  }
  return children;
}
