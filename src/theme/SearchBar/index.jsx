import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useLocation } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Link from '@docusaurus/Link';

export default function SearchBar() {
  const [open, setOpen] = useState(false);
  const [mac, setMac] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('idle');
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState(0);
  const engine = useRef(null);
  const baseUrl = useBaseUrl('/');
  const dialog = useRef(null);
  const trigger = useRef(null);
  const id = useId();
  const location = useLocation();
  const route = `${location.pathname}${location.search}${location.hash}`;
  const previousRoute = useRef(route);

  const close = useCallback(() => {
    dialog.current?.close();
    setOpen(false);
    trigger.current?.focus();
  }, []);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const shortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialog.current?.open) close();
        else setOpen(true);
      }
    };
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, [close]);

  useEffect(() => {
    if (!open) return undefined;
    const modal = dialog.current;
    modal.showModal();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => {
      const input = modal.querySelector('input');
      input?.focus();
      input?.select();
    });
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.style.overflow = overflow;
      if (modal.open) modal.close();
    };
  }, [open]);

  useEffect(() => {
    if (previousRoute.current !== route) {
      previousRoute.current = route;
      if (dialog.current?.open) close();
    }
  }, [route, close]);

  useEffect(() => {
    if (!open) return undefined;
    let cancelled = false;
    const term = query.trim();
    if (!term) {
      setResults([]);
      setStatus('idle');
      return undefined;
    }
    setStatus('loading');
    const timer = setTimeout(async () => {
      try {
        if (!engine.current) {
          const bundle = `${baseUrl}pagefind/pagefind.js`;
          engine.current = import(/* webpackIgnore: true */ bundle).then(async (pagefind) => {
            await pagefind.options({ baseUrl });
            return pagefind;
          }).catch((error) => { engine.current = null; throw error; });
        }
        const pagefind = await engine.current;
        const search = await pagefind.search(term);
        const pages = await Promise.all(search.results.slice(0, limit).map((result) => result.data()));
        if (cancelled) return;
        setResults(pages.map((page) => {
          // The first sub-result is Pagefind's most relevant section on the page.
          const section = page.sub_results?.[0];
          return {
            url: section?.url || page.url,
            title: page.meta.title,
            section: section?.title !== page.meta.title ? section?.title : '',
            excerpt: section?.excerpt || page.excerpt,
          };
        }));
        setTotal(search.results.length);
        setStatus('ready');
      } catch {
        if (!cancelled) setStatus('error');
      }
    }, 150);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [query, open, baseUrl, limit]);

  useEffect(() => {
    dialog.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [selected, results]);

  return <>
    <button ref={trigger} type="button" className="docs-search-trigger"
      aria-label="Search documentation" aria-haspopup="dialog" aria-expanded={open}
      aria-controls={`${id}-dialog`} onClick={() => setOpen(true)}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" /></svg>
      <span>Search docs</span><kbd>{mac ? '⌘' : 'Ctrl'} K</kbd>
    </button>
    <dialog ref={dialog} id={`${id}-dialog`} className="docs-search-dialog"
      aria-labelledby={`${id}-title`} aria-describedby={`${id}-help`}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClose={() => setOpen(false)}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
      }}
      onKeyDownCapture={(event) => {
        // Escape always dismisses the dialog, even while autocomplete is open.
        if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); }
      }}>
      <div className="docs-search-dialog__header">
        <h2 id={`${id}-title`}>Search documentation</h2>
        <button type="button" onClick={close} aria-label="Close search">Close <kbd>Esc</kbd></button>
      </div>
      <div className="docs-search-field">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" /></svg>
        <input type="search" value={query} onChange={(event) => {
          setQuery(event.target.value);
          setResults([]);
          setSelected(0);
          setLimit(20);
        }}
          placeholder="Search documentation…" aria-label="Search documentation"
          role="combobox" aria-autocomplete="list" aria-expanded={results.length > 0}
          aria-controls={`${id}-results`}
          aria-activedescendant={results.length ? `${id}-result-${selected}` : undefined}
          onKeyDown={(event) => {
            if (!results.length) return;
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              setSelected((value) => (value + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
            } else if (event.key === 'Enter') {
              event.preventDefault();
              dialog.current.querySelector(`[id="${id}-result-${selected}"]`)?.click();
            }
          }} />
      </div>
      <div className="docs-search-results" id={`${id}-results`} role="listbox" aria-label="Search results" aria-busy={status === 'loading'}>
        {results.map((result, index) => <Link key={result.url} to={result.url}
          id={`${id}-result-${index}`} role="option" aria-selected={selected === index}
          tabIndex={-1} className="docs-search-result" onClick={close}
          onMouseMove={() => setSelected(index)}>
          <span className="docs-search-result__title">{result.title}</span>
          {result.section && <span className="docs-search-result__section">{result.section}</span>}
          <span className="docs-search-result__excerpt" dangerouslySetInnerHTML={{ __html: result.excerpt }} />
        </Link>)}
      </div>
      <p className="docs-search-status" role="status">
        {status === 'idle' && 'Search titles, headings, and page contents.'}
        {status === 'loading' && 'Searching…'}
        {status === 'ready' && (results.length ? `${total} matching page${total === 1 ? '' : 's'}` : 'No results found. Try another search.')}
        {status === 'error' && 'Search could not load. Please try again.'}
      </p>
      {status === 'ready' && results.length < total && <button type="button"
        className="docs-search-more" onClick={() => setLimit((value) => value + 20)}>Show more results</button>}
      <p id={`${id}-help`} className="docs-search-dialog__help">↑ ↓ to navigate · Enter to open · Esc to close</p>
    </dialog>
  </>;
}
