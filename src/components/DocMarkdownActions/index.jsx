import React, { useEffect, useRef, useState } from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { Check, Copy, FileText } from 'lucide-react';
import styles from './styles.module.css';

/** The page's Markdown copy, written by plugins/llms.js: /docs/mcp/ is /docs/mcp.md, /docs/ is /docs/index.md. */
export function markdownPath(permalink) {
  const route = permalink.replace(/\/+$/, '');
  return route.endsWith('/docs') || route === '' ? `${route}/index.md` : `${route}.md`;
}

export default function DocMarkdownActions() {
  const { metadata } = useDoc();
  const { siteConfig } = useDocusaurusContext();
  const href = markdownPath(metadata.permalink);
  const [state, setState] = useState('idle');
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      const res = await fetch(href, { headers: { Accept: 'text/markdown' } });
      if (!res.ok) throw new Error(String(res.status));
      await navigator.clipboard.writeText(await res.text());
      setState('copied');
    } catch {
      setState('failed');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2000);
  }

  return (
    <>
      <Head>
        <link rel="alternate" type="text/markdown" href={`${siteConfig.url}${href}`} />
      </Head>
      <div className={styles.actions} data-pagefind-ignore="all">
        <button type="button" className={styles.action} onClick={copy} aria-live="polite">
          {state === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          <span>{state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy Markdown'}</span>
        </button>
        <a className={styles.action} href={href} target="_blank" rel="noopener" title="Open this page as Markdown">
          <FileText aria-hidden="true" />
          <span>View .md</span>
        </a>
      </div>
    </>
  );
}
