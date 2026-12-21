import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ArrowRight, MessageCircle, Calendar, FileText } from 'lucide-react';
import { CALENDLY_URL, WA_INDIA, WA_USA, waLink, mono } from './ui/primitives';
import { DESKS } from '../config/organization';

const DOCK_WA_MSG = 'Hi! I want a free Growth Audit for my business.';
const ACTIONS = [
  { id: 'book', Icon: Calendar, label: 'Book a 30-Min Strategy Call', sub: 'Instant US/Global & IN calendar', href: CALENDLY_URL },
  { id: 'brief', Icon: FileText, label: 'Request Written Audit Scope', sub: 'Instant email to hello@creativals.com', to: '/contact#audit-form' },
  { id: 'wa-us', Icon: MessageCircle, label: 'WhatsApp USA / Global Desk', sub: DESKS.usa.phoneDisplay, href: waLink(DOCK_WA_MSG, WA_USA) },
  { id: 'wa-in', Icon: MessageCircle, label: 'WhatsApp India HQ Desk', sub: DESKS.india.phoneDisplay, href: waLink(DOCK_WA_MSG, WA_INDIA) },
];

const ContactDock = () => {
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 180);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Exclude careers/hiring page and contact page (form & desks are already front-and-center)
  if (pathname.startsWith('/join-us') || pathname.startsWith('/contact')) return null;

  const hideMobileAtHero = !open && !pastHero;

  return (
    <div className={`cx-dock${hideMobileAtHero ? ' is-hero-hidden' : ''}`} data-surface="dark">
      {open && (
        <div style={{ width: 290, background: '#17151A', color: '#F4F2EC', border: '1.5px solid #17151A', borderRadius: 10, overflow: 'hidden', boxShadow: '5px 5px 0 #FFD84D' }}>
          <div style={{ padding: '0.9rem 1rem', borderBottom: '1px solid rgba(244,242,236,.16)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>Talk to Creativals</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem' }}>
                <span style={{ width: 6, height: 6, borderRadius: 2, background: '#3DDC84', display: 'inline-block' }} />
                <span style={mono({ fontSize: 11, letterSpacing: '.04em', textTransform: 'uppercase', color: 'rgba(244,242,236,.82)' })}>Global &amp; India Desks</span>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close contact options" style={{ background: 'rgba(244,242,236,.12)', border: 'none', borderRadius: 6, width: 32, height: 32, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F4F2EC', padding: 0 }}>
              <X size={15} />
            </button>
          </div>
          <div style={{ padding: '0.5rem' }}>
            {ACTIONS.map(({ id, Icon, label, sub, href, to }) => {
              const content = (
                <>
                  <div style={{ width: 34, height: 34, borderRadius: 6, background: '#FFD84D', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#17151A', flexShrink: 0 }}>
                    <Icon size={15} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, lineHeight: 1.25 }}>{label}</div>
                    <div style={mono({ fontSize: 11, color: 'rgba(244,242,236,.78)', marginTop: '0.15rem' })}>{sub}</div>
                  </div>
                  <ArrowRight size={13} color="#FFD84D" style={{ flexShrink: 0 }} />
                </>
              );
              const sharedStyle = {
                display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.7rem 0.7rem',
                borderRadius: 6, textDecoration: 'none', color: '#F4F2EC', marginBottom: '0.2rem', transition: 'background .15s',
              };
              return to ? (
                <Link key={id} to={to} onClick={() => setOpen(false)} className="cx-dock-item" style={sharedStyle}>
                  {content}
                </Link>
              ) : (
                <a key={id} href={href} target="_blank" rel="noreferrer" className="cx-dock-item" data-track-location={`floating_dock:${id}`} style={sharedStyle}>
                  {content}
                </a>
              );
            })}
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Contact Creativals"
        className="cx-dock-toggle"
        style={{
          padding: 0, borderRadius: 8,
          background: open ? '#17151A' : '#FFD84D',
          color: open ? '#F4F2EC' : '#17151A',
          border: '1.5px solid #17151A',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '3px 3px 0 rgba(23,21,26,.32)',
          transition: 'transform .15s ease-out, background .18s ease-out, color .18s ease-out',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; }}
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
      </button>
    </div>
  );
};

export default ContactDock;
