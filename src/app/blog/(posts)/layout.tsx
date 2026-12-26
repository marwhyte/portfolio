import { ReactNode } from 'react';
import { PostFrame } from './post-frame';

export default function PostsLayout({ children }: { children: ReactNode }) {
  return <PostFrame>{children}</PostFrame>;
}
