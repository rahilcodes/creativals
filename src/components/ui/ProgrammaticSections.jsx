import React from 'react';
import { Link } from 'react-router-dom';
import { getCollectionManifest } from '../../data/programmaticLoader';
import { CALENDLY_URL, Reveal, SecNum, WA_INDIA, mono, waLink } from './primitives';
import QuickAuditBox from './QuickAuditBox';
import DirectoryTrustBadges from './DirectoryTrustBadges';

export function ProgrammaticHero({
  eyebrow,
  h1,
  h1Accent,
  heroSub,
  stats = [],
  primaryCtaLabel = 'Request Scope Brief →',
  primaryCtaTo = '/contact',
  waMessage,
  breadcrumbBackTo,
  breadcrumbBackLabel,
  badges = [],
  children,
}) {
  const waHref = waMessage ? waLink(waMessage) : WA_INDIA;
  return (
    <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
      <div className="cx-wrap" style={{ paddingTop: 'clamp(40px, 5vw, 64px)', paddingBottom: 'clamp(46px, 6vw, 72px)' }}>
        {breadcrumbBackTo && breadcrumbBackLabel && (
          <Link
            to={breadcrumbBackTo}
            style={mono({
              display: 'inline-block',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '.12em',
              textTransform: 'uppercase',
              color: '#FFD84D',
              textDecoration: 'none',
              marginBottom: 18,
            })}
          >
            {breadcrumbBackLabel}
          </Link>
        )}

        <div>
          {eyebrow && (
            <div
              style={mono({
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '.1em',
                textTransform: 'uppercase',
                background: '#FFD84D',
                color: '#17151A',
                borderRadius: 4,
                padding: '6px 12px',
                marginBottom: 20,
              })}
            >
              {eyebrow}
            </div>
          )}

          <h1 className="cx-display cx-h1" style={{ fontSize: 'clamp(32px, 4.4vw, 58px)', marginBottom: 18, maxWidth: 940 }}>
            {h1}
            {h1Accent && (
              <>
                <br />
                <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>{h1Accent}</span>
              </>
            )}
          </h1>

          {heroSub && (
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 680, marginBottom: 24 }}>
              {heroSub}
            </p>
          )}

          {badges.length > 0 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
              {badges.map((b) => (
                <span
                  key={b}
                  style={mono({
                    fontSize: 11,
                    padding: '5px 10px',
                    borderRadius: 4,
                    border: '1px solid rgba(244,242,236,.32)',
                    background: 'rgba(23,21,26,.22)',
                    color: '#F4F2EC',
                  })}
                >
                  {b}
                </span>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: stats.length ? 28 : 0 }}>
            <Link to={primaryCtaTo} className="cx-btn cx-btn-lg cx-btn-yellow">
              {primaryCtaLabel}
            </Link>
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-outline-cream">
              Book 30-Min Call
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              style={mono({ fontSize: 11.5, color: '#FFD84D', textDecoration: 'underline', padding: '6px 4px' })}
            >
              OR WHATSAPP DESK →
            </a>
          </div>

          {stats.length > 0 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: 16,
                borderTop: '1px solid rgba(244,242,236,.28)',
                paddingTop: 18,
              }}
            >
              {stats.map((s) => (
                <div key={s.label || s.l}>
                  <div style={{ fontWeight: 900, fontSize: 'clamp(22px, 2.5vw, 32px)', lineHeight: 1.05, color: '#FFD84D' }}>
                    {s.value ?? s.v}
                  </div>
                  <div style={mono({ fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', opacity: .84, marginTop: 6 })}>
                    {s.label ?? s.l}
                  </div>
                </div>
              ))}
            </div>
          )}

          {children}
        </div>
      </div>
    </section>
  );
}

export function NarrativeSections({ sections = [], startNum = 1, surface = 'cream' }) {
  if (!Array.isArray(sections) || sections.length === 0) return null;
  const bg = surface === 'white' ? '#FFFFFF' : '#F4F2EC';
  return (
    <section style={{ background: bg, color: '#17151A', borderTop: surface === 'white' ? '2px solid #17151A' : undefined }}>
      <div className="cx-wrap cx-section">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 44 }}>
          {sections.map((sec, idx) => {
            const num = String(startNum + idx).padStart(2, '0');
            return (
              <article key={sec.id || sec.heading || idx} style={{ maxWidth: 920 }}>
                <Reveal><SecNum n={num} label={sec.eyebrow || sec.kicker || 'Analysis'} /></Reveal>
                <h2 className="cx-display cx-h2" style={{ fontSize: 'clamp(24px, 3vw, 38px)', marginBottom: 16 }}>
                  {sec.heading}
                </h2>
                {Array.isArray(sec.paragraphs) &&
                  sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} style={{ margin: '0 0 14px', fontSize: 16, lineHeight: 1.68, color: 'rgba(23,21,26,.84)' }}>
                      {p}
                    </p>
                  ))}
                {sec.body && (
                  <p style={{ margin: '0 0 14px', fontSize: 16, lineHeight: 1.68, color: 'rgba(23,21,26,.84)' }}>
                    {sec.body}
                  </p>
                )}
                {Array.isArray(sec.bullets) && sec.bullets.length > 0 && (
                  <ul style={{ margin: '16px 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: 10 }}>
                    {sec.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        style={{
                          background: surface === 'white' ? '#F4F2EC' : '#FFFFFF',
                          border: '1.5px solid #17151A',
                          borderRadius: 10,
                          padding: '12px 16px',
                          fontSize: 15,
                          lineHeight: 1.55,
                        }}
                      >
                        <strong style={{ color: 'var(--indigo)', marginRight: 8 }}>→</strong>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ComparisonTableSection({ title = 'Side-by-Side Breakdown', subtitle, columns = [], rows = [], secNum = '02' }) {
  if (!Array.isArray(rows) || rows.length === 0 || !Array.isArray(columns) || columns.length === 0) return null;
  return (
    <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '2px solid #17151A' }}>
      <div className="cx-wrap cx-section">
        <Reveal><SecNum n={secNum} label="Comparison matrix" /></Reveal>
        <h2 className="cx-display cx-h2" style={{ marginBottom: 12 }}>{title}</h2>
        {subtitle && <p className="cx-lead" style={{ maxWidth: 680, marginBottom: 24 }}>{subtitle}</p>}
        <div className="cx-cmp-wrap" style={{ overflowX: 'auto', border: '2px solid #17151A', borderRadius: 14, background: '#FFFFFF' }}>
          <table className="cx-cmp-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#17151A', color: '#FFD84D' }}>
                {columns.map((col) => (
                  <th key={col} style={mono({ padding: '14px 16px', fontSize: 11.5, letterSpacing: '.08em', textTransform: 'uppercase' })}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => {
                const cells = Array.isArray(row) ? row : columns.map((c) => row[c] ?? '');
                return (
                  <tr key={rIdx} style={{ borderTop: '1px solid rgba(23,21,26,.16)', background: rIdx % 2 === 1 ? '#F4F2EC' : '#FFFFFF' }}>
                    {cells.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        data-label={columns[cIdx] || ''}
                        style={{ padding: '14px 16px', fontSize: 14.5, lineHeight: 1.5, fontWeight: cIdx === 0 ? 700 : 400 }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function ChecklistCardsSection({ title = 'Implementation Checklist', items = [], secNum = '03', surface = 'cream' }) {
  if (!Array.isArray(items) || items.length === 0) return null;
  const bg = surface === 'white' ? '#FFFFFF' : '#F4F2EC';
  return (
    <section style={{ background: bg, color: '#17151A', borderTop: '2px solid #17151A' }}>
      <div className="cx-wrap cx-section">
        <Reveal><SecNum n={secNum} label="Execution steps" /></Reveal>
        <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>{title}</h2>
        <div className="cx-grid2" style={{ gap: 18 }}>
          {items.map((item, idx) => {
            const label = typeof item === 'string' ? item : item.title || item.step;
            const desc = typeof item === 'string' ? '' : item.desc || item.body || '';
            return (
              <div key={idx} className="cx-card" style={{ background: surface === 'white' ? '#F4F2EC' : '#FFFFFF' }}>
                <div style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', marginBottom: 8 })}>
                  {`STEP ${String(idx + 1).padStart(2, '0')}`}
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: 19, fontWeight: 800 }}>{label}</h3>
                {desc && <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.78)' }}>{desc}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FAQSection({ faqs = [], heading = 'Frequently Asked Questions', subtitle, secNum = '04' }) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;
  return (
    <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '2px solid #17151A' }}>
      <div className="cx-wrap cx-section">
        <div className="cx-grid-faq">
          <div>
            <Reveal><SecNum n={secNum} label="Buyer & technical FAQs" /></Reveal>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 16 }}>{heading}</h2>
            {subtitle && <p className="cx-lead" style={{ marginBottom: 20 }}>{subtitle}</p>}
            <DirectoryTrustBadges compact />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {faqs.map((f, idx) => (
              <details key={f.q} className="cx-faq" open={idx === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <span className="plus">+</span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function RelatedLinksSection({ links = [], title = 'Related Capabilities & Resources', collection, currentSlug, siblingCount = 3 }) {
  const siblings = React.useMemo(() => {
    if (!collection || !currentSlug) return [];
    const list = getCollectionManifest(collection);
    if (list.length <= 1) return [];
    const idx = list.findIndex((it) => it.slug === currentSlug);
    const start = idx >= 0 ? idx : 0;
    const out = [];
    const existing = new Set((links || []).map((l) => l.to || l.route));
    for (let step = 1; step < list.length && out.length < siblingCount; step++) {
      const cand = list[(start + step) % list.length];
      if (!cand?.route || existing.has(cand.route)) continue;
      existing.add(cand.route);
      out.push({
        to: cand.route,
        tag: cand.category || collection.replace(/-/g, ' '),
        label: cand.h1 || cand.title,
        note: (cand.heroSub || '').slice(0, 90),
      });
    }
    return out;
  }, [collection, currentSlug, links, siblingCount]);

  const combined = [...(Array.isArray(links) ? links : []), ...siblings];
  if (combined.length === 0) return null;
  return (
    <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
      <div className="cx-wrap cx-section">
        <div style={mono({ fontSize: 11, letterSpacing: '.14em', color: '#FFD84D', textTransform: 'uppercase', marginBottom: 18 })}>
          {title}
        </div>
        <div className="cx-grid3" style={{ gap: 16 }}>
          {combined.map((l) => (
            <Link
              key={l.to || l.route}
              to={l.to || l.route}
              style={{
                background: 'rgba(244,242,236,.06)',
                border: '1px solid rgba(244,242,236,.24)',
                borderRadius: 14,
                padding: '18px 20px',
                textDecoration: 'none',
                color: '#F4F2EC',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div>
                {l.tag && <div style={mono({ fontSize: 10.5, color: '#FFD84D', marginBottom: 6, textTransform: 'uppercase' })}>{l.tag}</div>}
                <div style={{ fontWeight: 800, fontSize: 16.5 }}>{l.label || l.title}</div>
                {l.note && <div style={{ fontSize: 13.5, opacity: .78, marginTop: 4 }}>{l.note}</div>}
              </div>
              <span style={{ fontWeight: 900, color: '#FFD84D', fontSize: 18 }}>→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AuditConsultationBand({ source = 'programmatic_page', defaultGoal, heading, subtitle }) {
  return (
    <section style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
      <div className="cx-wrap cx-section">
        <div className="cx-grid2" style={{ gap: 36, alignItems: 'start' }}>
          <div>
            <SecNum n="05" label="Next step" dark />
            <h2 className="cx-display cx-h2" style={{ marginBottom: 16 }}>
              Ready to ship<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>measurable growth?</span>
            </h2>
            <p className="cx-lead cx-lead-light" style={{ marginBottom: 22 }}>
              Tell us about your website, target market, and bottleneck. Our senior Kondapur HQ engineering and growth team replies within 2 business hours.
            </p>
            <DirectoryTrustBadges dark compact />
          </div>
          <QuickAuditBox
            source={source}
            defaultGoal={defaultGoal}
            heading={heading || 'Request a Custom Scope & Audit'}
            subtitle={subtitle}
          />
        </div>
      </div>
    </section>
  );
}

export function HubCardGrid({ items = [], emptyTitle, emptyBody, ctaLabel = 'Explore →' }) {
  if (!Array.isArray(items) || items.length === 0) {
    return (
      <div className="cx-card" style={{ background: '#FFFFFF', maxWidth: 720 }}>
        <h2 className="cx-display cx-h2" style={{ fontSize: 28, marginBottom: 12 }}>
          {emptyTitle || 'Directory updating'}
        </h2>
        <p style={{ margin: '0 0 20px', fontSize: 15.5, lineHeight: 1.6, color: 'rgba(23,21,26,.78)' }}>
          {emptyBody || 'New resources in this collection are being published. Explore our live capabilities or request a custom scope directly.'}
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/services" className="cx-btn cx-btn-ink cx-btn-sm">Browse Services →</Link>
          <Link to="/contact" className="cx-btn cx-btn-outline-ink cx-btn-sm">Contact Desk</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cx-grid3" style={{ gap: 20 }}>
      {items.map((item) => (
        <Link
          key={item.slug || item.route}
          to={item.route}
          className="cx-card"
          style={{
            background: '#FFFFFF',
            color: '#17151A',
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          {item.category && (
            <div style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', textTransform: 'uppercase' })}>
              {item.category}
            </div>
          )}
          <h2 style={{ margin: 0, fontWeight: 900, fontSize: 20, lineHeight: 1.25 }}>
            {item.h1 || item.title}
          </h2>
          {item.heroSub && (
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'rgba(23,21,26,.76)', flex: 1 }}>
              {item.heroSub}
            </p>
          )}
          <div style={mono({ fontSize: 11.5, fontWeight: 700, color: '#17151A', marginTop: 4 })}>
            {ctaLabel}
          </div>
        </Link>
      ))}
    </div>
  );
}
