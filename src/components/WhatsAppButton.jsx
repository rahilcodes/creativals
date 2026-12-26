import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CALENDLY_URL, WA_INDIA, WA_USA, waLink } from './ui/primitives';
import { DESKS } from '../config/organization';
import { Arr } from './ui/ds';

const DOCK_WA_MSG = 'Hi! I want a free Growth Audit for my business.';
const ACTIONS = [
  { id: 'book', label: 'Book a 30-Min Strategy Call', sub: 'Instant US/Global & IN calendar', href: CALENDLY_URL },
  { id: 'brief', label: 'Request Written Audit Scope', sub: 'Instant email to hello@creativals.com', to: '/contact#audit-form' },
  { id: 'wa-us', label: 'WhatsApp USA / Global Desk', sub: DESKS.usa.phoneDisplay, href: waLink(DOCK_WA_MSG, WA_USA) },
  { id: 'wa-in', label: 'WhatsApp India HQ Desk', sub: DESKS.india.phoneDisplay, href: waLink(DOCK_WA_MSG, WA_INDIA) },
];

/* Floating actions. Phones: a bar with audit, WhatsApp and a "more" button.
   Desktop: a WhatsApp pill and the same "more" button. "More" opens the full
   list of desks (calendar, written scope, USA and India WhatsApp). The dock
   appears after the first screen and steps aside when the closing band or
   footer (which carry the same actions) come into view. The visible state is
   a class toggled outside React, so the class list must stay constant here. */
const ContactDock = () => {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // Careers and contact pages already put the form and desks front and centre.
  const hidden = pathname.startsWith('/join-us') || pathname.startsWith('/contact');

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let queued = false;
    const paint = () => {
      queued = false;
      const end = document.querySelector('.cta, .ft');
      const nearEnd = end ? end.getBoundingClientRect().top < window.innerHeight * 0.9 : false;
      const on = window.scrollY > 520 && !nearEnd;
      el.classList.toggle('is-on', on);
      if (!on) setOpen(false);
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    paint();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [pathname, hidden]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (hidden) return null;

  return (
    <div ref={ref} className="dock nx" data-open={open ? '' : undefined}>
      {open && (
        <div className="dock-menu" id="dock-menu">
          <p className="dock-menu-h">Talk to Creativals</p>
          <p className="dock-menu-k">Global &amp; India Desks</p>
          {ACTIONS.map(({ id, label, sub, href, to }) => (to ? (
            <Link key={id} to={to} className="dock-item" onClick={() => setOpen(false)}>
              <span><b>{label}</b><small>{sub}</small></span><Arr />
            </Link>
          ) : (
            <a key={id} href={href} target="_blank" rel="noreferrer" className="dock-item" data-track-location={`floating_dock:${id}`} onClick={() => setOpen(false)}>
              <span><b>{label}</b><small>{sub}</small></span><Arr />
            </a>
          )))}
        </div>
      )}
      <Link className="dock-a dock-audit" to="/contact#audit-form" data-track-location="floating_dock:brief">Get Free Growth Audit</Link>
      <a className="dock-a dock-wa" href={waLink(DOCK_WA_MSG, WA_INDIA)} target="_blank" rel="noreferrer" data-track-location="floating_dock:wa-in">WhatsApp</a>
      <button type="button" className="dock-more" aria-label={open ? 'Close contact options' : 'Contact Creativals'} aria-expanded={open} aria-controls="dock-menu" onClick={() => setOpen((o) => !o)}>
        <span aria-hidden="true" />
      </button>
    </div>
  );
};

export default ContactDock;
