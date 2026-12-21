import React from 'react';
import { Link } from 'react-router-dom';
import { getRelatedServices } from '../data/allServices';
import { Reveal, SecNum, waLink, CALENDLY_URL, mono } from '../components/ui/primitives';
import { CasePreviewFrame } from '../components/visuals/ArchitectureVisuals';

const BLOG_VISUAL_MAP = {
  'app-development-companies-hyderabad-guide': { to: '/case-studies/learniz', client: 'Learniz SaaS Platform', domain: 'learniz.in', category: 'EDTECH WEB APP', desktop: '/work/learniz-desktop.webp', mobile: '/work/learniz-mobile.webp', caption: 'Real production EdTech web interface engineered for low-latency school workflows.', credit: true },
  'custom-web-development-vs-templates': { to: '/case-studies/curlvee', client: 'CurlVee Techno Labs', domain: 'curlvee.co.in', category: 'CUSTOM WEB ARCHITECTURE', desktop: '/work/curlvee-desktop.webp', mobile: '/work/curlvee-mobile.webp', caption: 'Custom component architecture replacing generic heavy themes with instant B2B load speeds.', credit: true },
  'shopify-vs-woocommerce-conversion-breakdown': { to: '/clients/lady-fauzia', client: 'Lady Fauzia Co.', domain: 'ladyfauzia.com', category: 'SHOPIFY COMMERCE', desktop: '/work/lady-fauzia-desktop.webp', mobile: '/work/lady-fauzia-mobile.webp', caption: 'Editorial D2C storefront engineered around fast mobile merchandising and clean checkout.', credit: true },
  'ranking-local-commercial-keywords-hyderabad': { to: '/clients/nexdesk', client: 'NexDesk Coworking', domain: 'nexdesk.in', category: 'HYDERABAD LOCAL SEO', desktop: '/work/nexdesk-desktop.webp', mobile: '/work/nexdesk-mobile.webp', caption: 'Local commercial search structure targeting Kondapur & HITEC City workspace buyers.', credit: true },
  'enterprise-web-portal-architecture': { to: '/case-studies/cmr-group-institutions', client: 'CMR Group of Institutions', domain: 'cmrgroup.edu.in', category: 'MULTI-CAMPUS PORTAL', desktop: '/work/cmr-group-desktop.webp', mobile: '/work/cmr-group-mobile.webp', caption: 'Scalable institutional portal architecture supporting thousands of prospective students.', credit: true },
  'speed-and-conversion-flaws-mobile-traffic': { to: '/case-studies/quick-cell-repairs', client: 'Quick Cell Repairs', domain: 'quickcellrepairs.ca', category: 'MOBILE SPEED & CONVERSION', desktop: '/work/quick-cell-repairs-desktop.webp', mobile: '/work/quick-cell-repairs-mobile.webp', caption: 'Mobile-first Next.js repair booking storefront built around sub-2s mobile Core Web Vitals.', credit: false },
  'digital-marketing-pricing-hyderabad-2026': { to: '/case-studies/amego-home-studio', client: 'Amego Home Studio', domain: 'amegohomestudio.com', category: 'FULL-FUNNEL ROI ARCHITECTURE', desktop: '/work/amego-home-studio-desktop.webp', mobile: '/work/amego-home-studio-mobile.webp', caption: 'Integrated website, cost estimator, and Google Search lead funnel built for turnkey interiors.', credit: true },
  'wordpress-vs-custom-website-development-hyderabad': { to: '/case-studies/glampinn-valley', client: 'Glampinn Valley', domain: 'glampinnvalley.com', category: 'CUSTOM WEB ENGINEERING', desktop: '/work/glampinn-valley-desktop.webp', mobile: '/work/glampinn-valley-mobile.webp', caption: 'Bespoke brand storytelling & availability flow engineered without bloated page builders.', credit: true },
  'ai-automation-workflows-for-smes-hyderabad': { to: '/clients/ansera', client: 'Ansera AI', domain: 'ansera.ai', category: 'AI ANSWER & WORKFLOW ENGINE', desktop: '/work/ansera-desktop.webp', mobile: '/work/ansera-mobile.webp', caption: 'AI-driven digital product & workflow integration eliminating manual enquiry lag.', credit: false },
  'digital-marketing-for-hospitals-real-estate-hyderabad': { to: '/case-studies/nexhouz', client: 'NexHouz PropTech', domain: 'nexhouz.com', category: 'HIGH-INTENT REAL ESTATE', desktop: '/work/nexhouz-desktop.webp', mobile: '/work/nexhouz-mobile.webp', caption: 'High-ticket real estate discovery architecture built around qualified buyer search.', credit: false },
  'branding-agency-hyderabad-identity-design-cost-guide': { to: '/clients/r9-convention', client: 'R9 Convention', domain: 'r9convention.com', category: 'BRAND & VENUE IDENTITY', desktop: '/work/r9-convention-desktop.webp', mobile: '/work/r9-convention-mobile.webp', caption: 'Premium brand positioning and digital storefront created for luxury Hyderabad hospitality.', credit: true },
};

const BlogArticleTemplate = ({ article, allArticles }) => {
  const related = (article.relatedSlugs || [])
    .map((s) => allArticles.find((a) => a.slug === s))
    .filter(Boolean);
  const relatedServices = getRelatedServices(article.relatedServices || []);
  const proofVisual = BLOG_VISUAL_MAP[article.slug] || BLOG_VISUAL_MAP['custom-web-development-vs-templates'];

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC', borderBottom: '4px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal immediate>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}>
              <Link to="/blog" className="cx-flink" style={{ color: 'rgba(244,242,236,.6)', fontSize: 13 }}>← Back to Blog</Link>
              <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(244,242,236,.3)' }} />
              <span className="cx-tag cx-tag-indigo">{article.category}</span>
            </div>
          </Reveal>
          <Reveal immediate>
            <h1 className="cx-display cx-h2" style={{ marginBottom: 20, maxWidth: 820 }}>
              {article.title}
            </h1>
          </Reveal>
          <Reveal immediate>
            <div style={mono({ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', fontSize: 12, color: 'rgba(244,242,236,.6)' })}>
              <span>{article.dateDisplay}</span>
              <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(244,242,236,.3)' }} />
              <span>{article.readTime}</span>
              <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(244,242,236,.3)' }} />
              <Link to="/mohammed-rahil-azeez" style={{ color: 'rgba(244,242,236,.9)', textDecoration: 'underline', textUnderlineOffset: 3 }}>By Mohammed Rahil Azeez</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── ARTICLE BODY ─────────────────────────────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <article className="cx-article-layout" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 48, maxWidth: 820 }}>

            {/* Table of Contents (layout contained to avoid font/hydration CLS) + Verified Visual Example */}
            <Reveal>
              <nav
                aria-label="Table of contents"
                className="cx-blog-toc"
                style={{
                  background: '#FFFFFF',
                  border: '2px solid #17151A',
                  borderRadius: 16,
                  padding: '24px 28px',
                  marginBottom: 8,
                }}
              >
                <div style={mono({ fontSize: 11.5, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 14, fontWeight: 700 })}>
                  In this article
                </div>
                <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {article.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        style={{ color: 'var(--indigo)', textDecoration: 'none', fontSize: 15, fontWeight: 600, lineHeight: 1.5 }}
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </Reveal>

            <Reveal>
              <div style={{ background: '#17151A', color: '#F4F2EC', border: '2px solid #17151A', borderRadius: 16, padding: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                  <span style={mono({ fontSize: 11, fontWeight: 700, color: '#FFD84D', letterSpacing: '.08em', textTransform: 'uppercase' })}>
                    {`PRODUCTION EXAMPLE IN PRACTICE · ${proofVisual.client}`}
                  </span>
                  <Link to={proofVisual.to} style={mono({ fontSize: 11, fontWeight: 700, color: '#3DDC84', textDecoration: 'underline' })}>
                    Inspect Build ↗
                  </Link>
                </div>
                <CasePreviewFrame
                  screenshotUrl={proofVisual.desktop}
                  mobileScreenshotUrl={proofVisual.mobile}
                  domain={proofVisual.domain}
                  creditVerified={proofVisual.credit}
                  eager
                  clientName={proofVisual.client}
                  categoryTag={proofVisual.category}
                  highlightStat={proofVisual.domain}
                />
                <p style={{ margin: '12px 0 0', fontSize: 14, lineHeight: 1.5, color: 'rgba(244,242,236,.88)' }}>
                  {proofVisual.caption}
                </p>
              </div>
            </Reveal>

            {/* Article Sections */}
            {article.sections.map((sec, i) => (
              <Reveal key={sec.id} delay={i * 60}>
                <section id={sec.id} style={{ scrollMarginTop: 100 }}>
                  <h2 style={{
                    fontSize: 'clamp(22px, 2.6vw, 28px)',
                    fontWeight: 800,
                    lineHeight: 1.25,
                    letterSpacing: '-0.015em',
                    margin: '0 0 18px',
                    paddingTop: 8,
                    borderTop: i > 0 ? '1px solid rgba(23,21,26,.12)' : 'none',
                  }}>
                    {sec.heading}
                  </h2>
                  <div
                    className="cx-article-body"
                    style={{ fontSize: 16.5, lineHeight: 1.75, color: 'rgba(23,21,26,.85)' }}
                    dangerouslySetInnerHTML={{ __html: sec.body }}
                  />
                </section>
              </Reveal>
            ))}
          </article>
        </div>
      </section>

      {/* ── RELATED SERVICES ─────────────────────────────────────── */}
      {relatedServices.length > 0 && (
        <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A' }}>
          <div className="cx-wrap cx-section">
            <Reveal><SecNum n="+" label="Explore Related Systems" yellow /></Reveal>
            <div className="cx-grid3" style={{ gap: 18 }}>
              {relatedServices.map((svc, i) => (
                <Reveal key={svc.slug} delay={i * 60}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="cx-card-invert"
                    style={{ padding: '22px 24px', height: '100%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}
                  >
                    <span style={{ fontWeight: 800, fontSize: 16.5, letterSpacing: '-0.01em' }}>{svc.title}</span>
                    <span aria-hidden="true" style={{ fontWeight: 900, fontSize: 18, flex: 'none' }}>→</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── RELATED ARTICLES ─────────────────────────────────────── */}
      {related.length > 0 && (
        <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '4px solid #17151A' }}>
          <div className="cx-wrap cx-section">
            <Reveal><SecNum n="—" label="Related Reads" /></Reveal>
            <div className="cx-grid2" style={{ gap: 28 }}>
              {related.map((rel, i) => (
                <Reveal key={rel.slug} delay={i * 90}>
                  <Link
                    to={`/blog/${rel.slug}`}
                    className="cx-card"
                    style={{
                      display: 'block',
                      textDecoration: 'none',
                      color: 'inherit',
                      background: '#F4F2EC',
                      border: '2px solid #17151A',
                      borderRadius: 16,
                      padding: 28,
                      transition: 'transform .15s, box-shadow .15s',
                    }}
                  >
                    <span className="cx-tag cx-tag-indigo" style={{ marginBottom: 14, display: 'inline-block' }}>{rel.category}</span>
                    <h3 style={{ fontSize: 19, fontWeight: 800, margin: '0 0 10px', lineHeight: 1.3, letterSpacing: '-0.01em' }}>
                      {rel.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: 'rgba(23,21,26,.65)' }}>
                      {rel.excerpt}
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section" style={{ textAlign: 'center' }}>
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 24 })}>
              Build with Creativals
            </div>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2-xl" style={{ marginBottom: 20 }}>
              Ready to build something<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>that actually scales?</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p style={{ margin: '0 auto 36px', maxWidth: 520, fontSize: 17, lineHeight: 1.6, color: 'rgba(244,242,236,.75)' }}>
              We turn architecture decisions into deployed, revenue-generating systems. Strategy, code, and growth — unified.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
              <a
                href={waLink(`Hi! I just read your article "${article.title}" and would like to discuss a project.`)}
                target="_blank"
                rel="noreferrer"
                data-track-location={`blog_article_cta:${article.slug}`}
                className="cx-btn cx-btn-lg cx-btn-yellow"
              >
                Get Free Growth Audit →
              </a>
              <Link to="/pricing" className="cx-btn cx-btn-lg cx-btn-outline-cream">
                Compare Plans &amp; Pricing →
              </Link>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer"
                data-track-location={`blog_article_calendly:${article.slug}`}
                className="cx-btn cx-btn-lg cx-btn-outline-cream"
              >
                Book 30-Min Call →
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default BlogArticleTemplate;
