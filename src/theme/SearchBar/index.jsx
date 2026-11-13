import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useLocation } from '@docusaurus/router';
import OriginalSearchBar from '@theme-original/SearchBar';

export default function SearchBar() {
  const [open, setOpen] = useState(false);
  const [mac, setMac] = useState(false);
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
      close();
    }
  }, [route, close]);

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
      <OriginalSearchBar />
      <p id={`${id}-help`} className="docs-search-dialog__help">↑ ↓ to navigate · Enter to open · Esc to close</p>
    </dialog>
  </>;
}
