import React from 'react';
import { Link } from 'react-router-dom';
import { getCollectionManifest } from '../../data/programmaticLoader';
import { CALENDLY_URL, WA_INDIA, waLink } from './primitives';
import { Arr, EndDot, Rv, SecLabel, noDash } from './ds';
import QuickAuditBox from './QuickAuditBox';
import DirectoryTrustBadges from './DirectoryTrustBadges';
import '../../styles/pages/programmatic.css';

/* A label's typed trailing arrow is drawn as the <Arr /> icon instead. */
const stripArrow = (label) => (typeof label === 'string' ? label.replace(/\s*[→↗]\s*$/, '') : label);

const OFFICIAL_DOC_URL_RE = /(https:\/\/(?:support\.google\.com|developers\.google\.com|developers\.facebook\.com|shopify\.dev|web\.dev|developer\.wordpress\.org|schema\.org)[^\s<>")]+)/g;

function renderWithCitations(text) {
  const clean = noDash(text);
  if (typeof clean !== 'string' || !clean.includes('https://')) return clean;
  const parts = [];
  let last = 0;
  for (const m of clean.matchAll(OFFICIAL_DOC_URL_RE)) {
    const start = m.index ?? 0;
    const raw = m[1];
    const url = raw.replace(/[.,;:!?]+$/, '');
    const trailing = raw.slice(url.length);
    if (start > last) parts.push(clean.slice(last, start));
    parts.push(
      <a key={`${start}-${url}`} href={url} target="_blank" rel="noopener noreferrer">
        {url}
      </a>
    );
    if (trailing) parts.push(trailing);
    last = start + raw.length;
  }
  if (last === 0) return clean;
  if (last < clean.length) parts.push(clean.slice(last));
  return parts;
}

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
  const isLong = typeof h1 === 'string' && h1.length > 34;
  return (
    <section className="phero nx">
      <div className="wrap phero-in is-solo">
        <div>
          {breadcrumbBackTo && breadcrumbBackLabel && (
            <Link className="back" to={breadcrumbBackTo}>
              {breadcrumbBackLabel}
            </Link>
          )}

          {eyebrow && <p className="eyebrow">{eyebrow}</p>}

          <h1 className={`h1${isLong ? ' pg-h1-long' : ''}`}>
            {h1Accent ? `${noDash(h1)} ` : noDash(h1)}
            {h1Accent && (
              <>
                <br />
                <em><EndDot>{h1Accent}</EndDot></em>
              </>
            )}
          </h1>

          {heroSub && <p className="lede">{noDash(heroSub)}</p>}

          {badges.length > 0 && (
            <div className="pills">
              {badges.map((b) => (
                <span key={b}>{noDash(b)}</span>
              ))}
            </div>
          )}

          <div className="phero-cta">
            <Link to={primaryCtaTo} className="btn btn-ink">
              {stripArrow(primaryCtaLabel)}
              <Arr />
            </Link>
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn btn-line">
              Book 30-Min Call
            </a>
            <a href={waHref} target="_blank" rel="noreferrer" className="tlink">
              OR WHATSAPP DESK <Arr />
            </a>
          </div>

          {stats.length > 0 && (
            <div className="kv pg-kv">
              {stats.map((s) => (
                <div key={s.label || s.l}>
                  <div className="kv-v">{s.value ?? s.v}</div>
                  <div className="kv-l">{noDash(s.label ?? s.l)}</div>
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
  return (
    <section className={`sec nx${surface === 'white' ? '' : ' sec-tint'}`}>
      <div className="wrap">
        {sections.map((sec, idx) => {
          const num = String(startNum + idx).padStart(2, '0');
          return (
            <article key={sec.id || sec.heading || idx} className="pg-art">
              <Rv>
                <SecLabel n={num}>{sec.eyebrow || sec.kicker || 'Analysis'}</SecLabel>
                <h2 className="h2 h2-sm">{noDash(sec.heading)}</h2>
              </Rv>
              <div className="pg-body">
                {Array.isArray(sec.paragraphs) &&
                  sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{renderWithCitations(p)}</p>
                  ))}
                {sec.body && <p>{renderWithCitations(sec.body)}</p>}
                {Array.isArray(sec.bullets) && sec.bullets.length > 0 && (
                  <ul className="ticks">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{renderWithCitations(b)}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function ComparisonTableSection({ title = 'Side-by-Side Breakdown', subtitle, columns = [], rows = [], secNum = '02' }) {
  if (!Array.isArray(rows) || rows.length === 0 || !Array.isArray(columns) || columns.length === 0) return null;
  return (
    <section className="sec nx">
      <div className="wrap">
        <Rv as="header" className="sec-head">
          <SecLabel n={secNum}>Comparison matrix</SecLabel>
          <h2 className="h2 h2-sm">{noDash(title)}</h2>
          {subtitle && (
            <div className="sec-side">
              <p className="lede">{noDash(subtitle)}</p>
            </div>
          )}
        </Rv>
        <div className={`pg-table-wrap${columns.length > 3 ? ' is-wide' : ''}`}>
          <table className="pg-table">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col} scope="col">{noDash(col)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => {
                const cells = Array.isArray(row) ? row : columns.map((c) => row[c] ?? '');
                return (
                  <tr key={rIdx}>
                    {cells.map((cell, cIdx) => (
                      <td key={cIdx} data-label={columns[cIdx] || ''}>{noDash(cell)}</td>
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
  return (
    <section className={`sec nx${surface === 'white' ? '' : ' sec-tint'}`}>
      <div className="wrap">
        <Rv as="header" className="sec-head">
          <SecLabel n={secNum}>Execution steps</SecLabel>
          <h2 className="h2 h2-sm">{noDash(title)}</h2>
        </Rv>
        <div className="pts pts-2">
          {items.map((item, idx) => {
            const label = typeof item === 'string' ? item : item.title || item.step;
            const desc = typeof item === 'string' ? '' : item.desc || item.body || '';
            return (
              <div key={idx} className="pt">
                <div className="pt-k">{`STEP ${String(idx + 1).padStart(2, '0')}`}</div>
                <h3 className="pt-t">{noDash(label)}</h3>
                {desc && <p>{noDash(desc)}</p>}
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
    <section className="sec nx">
      <div className="wrap faq">
        <Rv className="faq-side">
          <SecLabel n={secNum}>Buyer &amp; technical FAQs</SecLabel>
          <h2 className="h2 h2-sm">{noDash(heading)}</h2>
          {subtitle && <p className="lede">{noDash(subtitle)}</p>}
          <div style={{ marginTop: subtitle ? 0 : 22 }}>
            <DirectoryTrustBadges compact />
          </div>
        </Rv>
        <div className="faq-list">
          {faqs.map((f, idx) => (
            <details key={f.q} className="qa" open={idx === 0}>
              <summary>
                <h3>{noDash(f.q)}</h3>
                <span className="qa-i">+</span>
              </summary>
              <p>{noDash(f.a)}</p>
            </details>
          ))}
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
    <section className="sec sec-lav nx">
      <div className="wrap">
        <div className="sub-h" style={{ marginTop: 0 }}>{noDash(title)}</div>
        <div className="pts">
          {combined.map((l) => (
            <Link key={l.to || l.route} to={l.to || l.route} className="pt">
              {l.tag && <span className="pt-k">{noDash(l.tag)}</span>}
              <span className="pt-t pt-go">
                <span>{noDash(l.label || l.title)}</span>
                <Arr />
              </span>
              {l.note && <p>{noDash(l.note)}</p>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AuditConsultationBand({ source = 'programmatic_page', defaultGoal, heading, subtitle, secNum = '05' }) {
  return (
    <section className="cta nx">
      <div className="wrap">
        <div className="pg-band">
          <Rv>
            <SecLabel n={secNum}>Next step</SecLabel>
            <h2 className="h2">
              Ready to ship<br />
              <span className="dim">measurable growth?</span>
            </h2>
            <p className="lede">
              Tell us about your website, target market, and bottleneck. Our senior Kondapur HQ engineering and growth team replies within 2 business hours.
            </p>
            <DirectoryTrustBadges dark compact />
          </Rv>
          <QuickAuditBox
            source={source}
            defaultGoal={defaultGoal}
            heading={heading || 'Request a Custom Scope & Audit'}
            subtitle={subtitle}
          />
        </div>
      </div>
      <span className="cta-mark" aria-hidden="true" />
    </section>
  );
}

export function HubCardGrid({ items = [], emptyTitle, emptyBody, ctaLabel = 'Explore →' }) {
  if (!Array.isArray(items) || items.length === 0) {
    return (
      <div className="panel" style={{ maxWidth: 720 }}>
        <h2 className="panel-t">{emptyTitle || 'Directory updating'}</h2>
        <p>
          {emptyBody || 'New resources in this collection are being published. Explore our live capabilities or request a custom scope directly.'}
        </p>
        <div className="btn-row" style={{ marginTop: 20 }}>
          <Link to="/services" className="btn btn-ink btn-sm">Browse Services <Arr /></Link>
          <Link to="/contact" className="btn btn-line btn-sm">Contact Desk</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pts">
      {items.map((item) => (
        <Link key={item.slug || item.route} to={item.route} className="pt">
          {item.category && <span className="pt-k">{item.category}</span>}
          <h2 className="pt-t">{noDash(item.h1 || item.title)}</h2>
          {item.heroSub && <p>{noDash(item.heroSub)}</p>}
          <span className="pg-go">
            {stripArrow(ctaLabel)}
            <Arr />
          </span>
        </Link>
      ))}
    </div>
  );
}
