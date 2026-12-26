import React, { useEffect, useRef } from 'react';
import { WA_INDIA } from '../ui/primitives';
import { Arr, Dot, Rv, SecLabel } from '../ui/ds';

/* `v` is the on-page wording: the original copy with long dashes replaced by
   commas, as the design system requires. */
const STEPS = [
  { n: '01', title: 'Targeted ads', tag: 'Attract', v: 'Meta & Google campaigns aimed at your exact customer, by location, intent, and behaviour. No guesswork, no boosting posts.' },
  { n: '02', title: 'A page built to close', tag: 'Convert', v: 'Not a generic homepage, a focused landing page engineered to turn clicks into enquiries. A closer, not a brochure.' },
  { n: '03', title: 'CRM & lead tracking', tag: 'Capture', v: 'Every lead captured, tagged, and tracked automatically. Nothing falls through the cracks. Ever.' },
  { n: '04', title: '24/7 automation', tag: 'Nurture', v: 'Auto follow-up on WhatsApp & email. Your leads get nurtured around the clock, even the ones who enquire at 2 AM.' },
  { n: '05', title: 'Revenue, not reports', tag: 'Close ROI', v: 'You receive warm, ready-to-buy leads, not traffic metrics that only look good in a PDF.' },
];

/* The rail fills and each step lights up as the section scrolls through. */
const SystemMethod = () => {
  const stepsRef = useRef(null);

  useEffect(() => {
    const steps = stepsRef.current;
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
  }, []);

  return (
    <section id="system" className="sec sec-lav nx">
      <div className="wrap">
        <Rv as="header" className="sec-head">
          <SecLabel n="04">Our working process</SecLabel>
          <h2 className="h2">How strategy, design &amp; ads<br /><span className="dim">turn clicks into customers<Dot /></span></h2>
          <div className="sec-side">
            <p className="lede">We connect targeted acquisition, fast conversion destinations, brand clarity, CRM capture, and 24/7 WhatsApp/email automation into one measurable system.</p>
          </div>
        </Rv>

        <div className="steps" ref={stepsRef}>
          <div className="steps-rail" aria-hidden="true"><span /></div>
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <div className="step-n">{s.n}</div>
              <div className="step-t">{s.title}</div>
              <div className="step-b">{s.v}</div>
              <div className="step-tag">{s.tag}</div>
            </div>
          ))}
        </div>

        <Rv className="steps-cta">
          <a className="btn btn-paper" href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="system_method">Build this for my business <Arr /></a>
          <span className="fine">FREE AUDIT · NO COMMITMENT · REPLY IN 2 HRS</span>
        </Rv>
      </div>
    </section>
  );
};

export default SystemMethod;
