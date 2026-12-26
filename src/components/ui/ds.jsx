/* eslint-disable react-refresh/only-export-components -- small shared helpers are colocated */
import React, { useEffect, useRef } from 'react';

/* True when motion should be skipped: reduced-motion preference, automated
   snapshots (the prerender runs a headless browser), or ?still review mode.
   Everything gated on this is an enhancement; content never depends on it. */
export const isCalm = () =>
  typeof window === 'undefined' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  navigator.webdriver === true ||
  /[?&]still\b/.test(window.location.search);

/* North-east arrow used after button and link labels. Decorative. */
export function Arr({ down = false }) {
  return (
    <span className={`arr${down ? ' arr-d' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 16 16" width="16" height="16" focusable="false">
        <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/* The blue full stop that ends a heading. `ch` is the heading's own final
   punctuation, so the words on the page are unchanged. */
export const Dot = ({ ch = '.' }) => <i className="dot">{ch}</i>;

/* Visible text uses no long dashes (design system rule): they become commas.
   Wording is untouched; alt text, meta tags and structured data keep the
   original string. */
export const noDash = (text) => (typeof text === 'string' ? text.replace(/\s*—\s*/g, ', ') : text);

/* A heading phrase whose final full stop, question mark or exclamation mark is
   drawn as the blue dot. Same characters, different colour. */
export function EndDot({ children }) {
  const text = noDash(children);
  const m = typeof text === 'string' ? /^(.*?)([.?!])\s*$/s.exec(text) : null;
  return m ? <>{m[1]}<Dot ch={m[2]} /></> : text;
}

/* Lights the steps of a .steps block and fills its rail as it scrolls by. */
export function useStepsRail(ref) {
  useEffect(() => {
    const steps = ref.current;
    if (!steps) return undefined;
    const els = Array.from(steps.querySelectorAll('.step'));
    let raf = 0;
    const paint = () => {
      const r = steps.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.72 - r.top) / r.height));
      steps.style.setProperty('--p', p.toFixed(3));
      els.forEach((el, i) => {
        const lit = p * els.length >= i + 0.35;
        el.classList.toggle('is-lit', lit);
        el.classList.toggle('is-dim', !lit);
      });
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    paint();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [ref]);
}

/* Small uppercase label above a section heading. The section number stays in
   the HTML (hidden by CSS) so the page's words are unchanged. */
export const SecLabel = ({ n, children }) => (
  <p className="sec-label">{n && <span className="n">{n}</span>}{children}</p>
);

/* Fade-and-rise on scroll. The hiding class is added by script only to
   elements that start below the screen, so prerendered HTML is always fully
   visible and nothing flashes on load. */
export function Rv({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || isCalm() || !('IntersectionObserver' in window)) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.93) return undefined;
    el.classList.add('rv-wait');
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      el.classList.add('rv-in');
      el.classList.remove('rv-wait');
      io.disconnect();
    }, { rootMargin: '0px 0px -7% 0px' });
    io.observe(el);
    return () => { io.disconnect(); el.classList.remove('rv-wait'); };
  }, []);
  return <Tag ref={ref} className={className || undefined} {...rest}>{children}</Tag>;
}

const kindOf = (categoryTag) => (categoryTag ? categoryTag.replace(/·/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase() : '');

/* Alt text for a client screenshot pair. Same wording the site has always used. */
export const frameAlts = (clientName, categoryTag) => {
  const kind = kindOf(categoryTag);
  return {
    deskAlt: `${clientName}${kind ? ` — ${kind}` : ''} desktop website built by Creativals`,
    mobAlt: `${clientName}${kind ? ` (${kind})` : ''} mobile responsive layout by Creativals`,
  };
};

/* Client screenshot shown whole at 16:10, with the site address above it and
   an optional phone capture overlapping the corner. */
export function Frame({ url, verified = true, desk, mob, deskAlt, mobAlt, sizes = '(max-width: 720px) 92vw, (max-width: 1100px) 46vw, 440px', eager = false, priority = false }) {
  const responsive = desk.endsWith('-desktop.webp');
  return (
    <div className="frame">
      <div className="frame-bar">
        <span className="frame-url">{url}</span>
        <span className="frame-ok">{verified ? 'Verified' : 'Live'}</span>
      </div>
      <div className="frame-shot">
        <img
          src={desk}
          srcSet={responsive ? `${desk.replace('-desktop.webp', '-desktop-sm.webp')} 640w, ${desk} 1280w` : undefined}
          sizes={responsive ? sizes : undefined}
          alt={deskAlt}
          width={640}
          height={400}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
        />
      </div>
      {mob && (
        <div className="phone">
          <img src={mob} alt={mobAlt} width={160} height={320} loading={eager ? 'eager' : 'lazy'} decoding={eager ? 'sync' : 'async'} />
        </div>
      )}
    </div>
  );
}

/* Thin progress line under a sideways swipe row (phones and tablets). */
export function SwipeBar({ rowRef, watch }) {
  const barRef = useRef(null);
  useEffect(() => {
    const row = rowRef.current;
    const bar = barRef.current;
    if (!row || !bar) return undefined;
    const thumb = bar.firstChild;
    let queued = false;
    const update = () => {
      queued = false;
      const sw = row.scrollWidth;
      const cw = row.clientWidth;
      bar.hidden = sw <= cw + 4;
      if (bar.hidden) return;
      const w = Math.max(0.12, cw / sw);
      thumb.style.width = `${w * 100}%`;
      thumb.style.left = `${(row.scrollLeft / (sw - cw)) * (1 - w) * 100}%`;
    };
    const request = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    row.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
    return () => { row.removeEventListener('scroll', request); window.removeEventListener('resize', request); };
  }, [rowRef, watch]);
  return <div ref={barRef} className="swipe-bar" aria-hidden="true"><i /></div>;
}
