'use client';

import { useEffect } from 'react';
import 'highlight.js/styles/github-dark.css'; // Theme choice

const CodeSnippet = ({
  code,
  language,
}: {
  code: string;
  language: string;
}) => {
  useEffect(() => {
    import('highlight.js').then(({ default: hljs }) => hljs.highlightAll());
  }, []);

  return (
    <pre>
      <code className={language}>{code}</code>
    </pre>
  );
};

export default CodeSnippet;
