import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { WA_INDIA, waLink } from './ui/primitives';

const DOCK_WA_MSG = 'Hi! I want a free Growth Audit for my business.';

/* Floating actions. Phones: a two-button bar (audit + WhatsApp). Desktop: one
   WhatsApp pill. Appears after the first screen and steps aside when the
   closing band or footer (which carry the same actions) come into view. */
const ContactDock = () => {
  const ref = useRef(null);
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
      el.classList.toggle('is-on', window.scrollY > 520 && !nearEnd);
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    paint();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [pathname, hidden]);

  if (hidden) return null;

  return (
    <div ref={ref} className="dock nx">
      <Link to="/contact#audit-form" data-track-location="floating_dock:brief">Get Free Growth Audit</Link>
      <a href={waLink(DOCK_WA_MSG, WA_INDIA)} target="_blank" rel="noreferrer" data-track-location="floating_dock:wa-in">WhatsApp</a>
    </div>
  );
};

export default ContactDock;
