/* eslint-disable react-refresh/only-export-components -- shared constants are intentionally colocated */
import React, { useEffect, useRef } from 'react';
import { CHANNELS, DESKS } from '../../config/organization';
import { getAttribution } from '../../utils/leadPipeline';

export const WA_INDIA = DESKS.india.whatsappUrl;
export const WA_USA = DESKS.usa.whatsappUrl;
export const CALENDLY_URL = CHANNELS.calendlyUrl;
export const CONTACT_EMAIL = CHANNELS.salesEmail;
export const CAREERS_EMAIL = CHANNELS.careersEmail;

export const waLink = (msg, phone = WA_INDIA) => {
  const base = phone.startsWith('http') ? phone : `https://wa.me/${phone.replace(/[^0-9]/g, '')}`;
  return `${base}?text=${encodeURIComponent(msg)}`;
};

/** Shared monospace style helper inheriting var(--font-mono) metric-matched fallbacks. */
export const mono = (extra = {}) => ({ fontFamily: 'var(--font-mono)', ...extra });

/* Dispatch GA4 custom conversion events via gtag() enriched with attribution context. */
export const trackEvent = (eventName, params = {}) => {
  if (typeof window === 'undefined') return;
  const attr = getAttribution();
  const enriched = {
    ...(attr.utm_source ? { utm_source: attr.utm_source } : {}),
    ...(attr.utm_medium ? { utm_medium: attr.utm_medium } : {}),
    ...(attr.utm_campaign ? { utm_campaign: attr.utm_campaign } : {}),
    ...(attr.gclid ? { gclid: attr.gclid } : {}),
    ...params,
  };
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, { transport_type: 'beacon', ...enriched });
  } else {
    window.dataLayer.push({ event: eventName, ...enriched });
  }
};

/**
 * Capture outbound conversion clicks uniformly across commercial routes.
 * /join-us career links never fire commercial whatsapp_cta_click Key Events.
 */
export const trackConversionLinkClick = (event) => {
  const link = event?.target?.closest?.('a[href]');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  const pagePath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const location = link.dataset.trackLocation || pagePath;
  const isCareerPage = pagePath.startsWith('/join-us') || link.dataset.trackFunnel === 'careers';

  if (isCareerPage) {
    if (href.includes('wa.me/')) {
      trackEvent('career_whatsapp_click', { location, page_path: pagePath, enquiry_type: 'career', funnel_type: 'careers', link_url: href.split('?')[0] });
    } else if (href.startsWith('mailto:')) {
      trackEvent('career_apply_click', { location, page_path: pagePath, enquiry_type: 'career', funnel_type: 'careers' });
    }
    return;
  }

  if (href.includes('wa.me/')) {
    const desk = href.includes('16286284743') ? 'usa' : 'india';
    trackEvent('whatsapp_cta_click', { location, page_path: pagePath, desk, funnel_type: 'commercial', link_url: href.split('?')[0] });
    trackEvent('sales_whatsapp_click', { location, page_path: pagePath, desk });
  } else if (href.includes('calendly.com')) {
    trackEvent('calendly_cta_click', { location, page_path: pagePath, link_url: href.split('?')[0] });
  } else if (href.startsWith('mailto:')) {
    trackEvent('email_cta_click', { location, page_path: pagePath });
  } else if (href.startsWith('tel:')) {
    trackEvent('phone_cta_click', { location, page_path: pagePath });
  }
};

/* Content container — always starts visible (opacity: 1) so no section ever renders blank
   in static HTML, fast scrolls, screenshots, or automated DOM checks. */
export function Reveal({ delay = 0, as: Tag = 'div', className = '', style, children, immediate: _immediate, ...rest }) {
  return (
    <Tag
      className={`cx-reveal is-in ${className}`.trim()}
      style={{ '--d': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* Infinite ticker marquee. Renders the segment twice for a seamless loop. */
export function Marquee({ children, speed = 22, reverse = false, style, segStyle }) {
  return (
    <div className="cx-marquee" style={style} aria-hidden="true">
      <div className={`cx-marquee-track${reverse ? ' rev' : ''}`} style={{ '--speed': `${speed}s` }}>
        <div className="cx-marquee-seg" style={segStyle}>{children}</div>
        <div className="cx-marquee-seg" style={segStyle}>{children}</div>
      </div>
    </div>
  );
}

/* Spinning circular text badge with a center action. */
export function SpinBadge({ text, size = 116, href = WA_INDIA, inset = 35, style, trackLocation }) {
  const r = size * 0.457;
  const c = size / 2 + 3;
  return (
    <div style={{ position: 'relative', width: size, height: size, flex: 'none', ...style }}>
      <div style={{ position: 'absolute', inset: 0, animation: 'cxSpin 14s linear infinite' }}>
        <svg viewBox={`0 0 ${size + 6} ${size + 6}`} width={size} height={size}>
          <defs>
            <path id={`cx-circ-${size}`} d={`M${c},${c} m-${r},0 a${r},${r} 0 1,1 ${r * 2},0 a${r},${r} 0 1,1 -${r * 2},0`} />
          </defs>
          <text style={{ fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '.22em', fill: '#F4F2EC' }}>
            <textPath href={`#cx-circ-${size}`}>{text}</textPath>
          </text>
        </svg>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        data-track-location={trackLocation}
        aria-label="Get a free audit on WhatsApp"
        style={{
          position: 'absolute', inset, borderRadius: '50%', background: '#FFD84D', color: '#17151A',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900,
          fontSize: size > 130 ? 24 : 20, textDecoration: 'none', transition: 'transform .15s',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.12)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      >
        →
      </a>
    </div>
  );
}

/* Yellow scroll progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      el.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div ref={ref} style={{ position: 'fixed', top: 0, left: 0, height: 4, width: 0, background: '#FFD84D', zIndex: 99 }} />;
}

/* Numbered section chip: [01] label — colors adapt to section background. */
export function SecNum({ n, label, dark = false, yellow = false }) {
  const chip = yellow
    ? { background: '#17151A', color: '#FFD84D' }
    : dark
      ? { background: '#FFD84D', color: '#17151A' }
      : { background: '#17151A', color: '#F4F2EC' };
  return (
    <div className="cx-secnum">
      <span className="n" style={chip}>{n}</span>
      <span className="t">{label}</span>
    </div>
  );
}
