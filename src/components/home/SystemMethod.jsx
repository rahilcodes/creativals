import React, { useEffect, useRef } from 'react';
import { Reveal, SecNum, WA_INDIA, mono } from '../ui/primitives';

const STEPS = [
  { n: '01', title: 'Targeted ads', tag: 'Attract', body: 'Meta & Google campaigns aimed at your exact customer — by location, intent, and behaviour. No guesswork, no boosting posts.' },
  { n: '02', title: 'A page built to close', tag: 'Convert', body: 'Not a generic homepage — a focused landing page engineered to turn clicks into enquiries. A closer, not a brochure.' },
  { n: '03', title: 'CRM & lead tracking', tag: 'Capture', body: 'Every lead captured, tagged, and tracked automatically. Nothing falls through the cracks. Ever.' },
  { n: '04', title: '24/7 automation', tag: 'Nurture', body: 'Auto follow-up on WhatsApp & email. Your leads get nurtured around the clock — even the ones who enquire at 2 AM.' },
  { n: '05', title: 'Revenue, not reports', tag: 'Close ROI', close: true, body: 'You receive warm, ready-to-buy leads — not traffic metrics that only look good in a PDF.' },
];

/* Scroll-driven rail: crisp solid yellow fill without decorative glow. */
const SystemMethod = () => {
  const wrapRef = useRef(null);
  const fillRef = useRef(null);
  const rowRefs = useRef([]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const wrap = wrapRef.current;
        const fill = fillRef.current;
        if (!wrap || !fill) return;
        const r = wrap.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        const p = Math.max(0, Math.min(1, (vh * 0.72 - r.top) / r.height));
        fill.style.height = p * 100 + '%';
        rowRefs.current.forEach((el, i) => {
          if (!el) return;
          const on = p * 5 >= i + 0.45;
          el.style.color = on ? '#FFD84D' : 'rgba(244,242,236,.62)';
        });
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="system" data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
      {/* ── CAPABILITIES + PROCESS INTRO — ink ── */}
      <div className="cx-wrap cx-section">
        <Reveal><SecNum n="04" label="Our working process" dark /></Reveal>
        <Reveal delay={60}>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 16 }}>
            How strategy, design &amp; ads<br />
            <span style={{ color: '#FFD84D' }}>turn clicks into customers.</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="cx-lead cx-lead-light" style={{ margin: '0 0 46px', maxWidth: 620, color: 'rgba(244,242,236,.88)' }}>
            We connect targeted acquisition, fast conversion destinations, brand clarity, CRM capture, and 24/7 WhatsApp/email automation into one measurable system.
          </p>
        </Reveal>

        <div ref={wrapRef} style={{ display: 'flex', flexDirection: 'column', position: 'relative', paddingLeft: 32 }}>
          <div style={{ position: 'absolute', left: 9, top: 0, bottom: 0, width: 2, background: 'rgba(244,242,236,.18)' }} />
          <div ref={fillRef} style={{ position: 'absolute', left: 9, top: 0, height: '0%', width: 2, background: '#FFD84D', transition: 'height .22s linear' }}>
            <div style={{ position: 'absolute', bottom: -5, left: -4, width: 10, height: 10, borderRadius: 2, background: '#FFD84D' }} />
          </div>

          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 50} className="cx-sysrow">
              <div ref={(el) => { rowRefs.current[i] = el; }} style={{ fontWeight: 900, fontSize: 44, fontStretch: '112%', color: 'rgba(244,242,236,.62)', transition: 'color .25s ease-out' }}>
                {s.n}
              </div>
              <div style={{ fontWeight: 800, fontSize: 24, letterSpacing: '-0.01em' }}>{s.title}</div>
              <div className="cx-sysdesc" style={{ fontSize: 15.5, lineHeight: 1.58, color: 'rgba(244,242,236,.88)' }}>{s.body}</div>
              <div
                className="cx-systag"
                style={mono(
                  s.close
                    ? { fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', background: '#FFD84D', color: '#17151A', borderRadius: 4, padding: '6px 11px', whiteSpace: 'nowrap' }
                    : { fontSize: 11, letterSpacing: '.06em', textTransform: 'uppercase', color: '#F4F2EC', border: '1px solid rgba(244,242,236,.42)', borderRadius: 4, padding: '6px 11px', whiteSpace: 'nowrap' }
                )}
              >
                {s.tag}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div style={{ marginTop: 48, display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}>
            <a href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="system_method" className="cx-btn cx-btn-lg cx-btn-cream">Build this for my business →</a>
            <span style={mono({ fontSize: 11.5, letterSpacing: '.06em', color: 'rgba(244,242,236,.82)' })}>FREE AUDIT · NO COMMITMENT · REPLY IN 2 HRS</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default SystemMethod;
