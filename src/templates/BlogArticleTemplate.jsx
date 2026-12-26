import React from 'react';
import { Link } from 'react-router-dom';
import { getRelatedServices } from '../data/allServices';
import { waLink, CALENDLY_URL } from '../components/ui/primitives';
import { Arr, SecLabel, noDash } from '../components/ui/ds';
import { CasePreviewFrame } from '../components/visuals/ArchitectureVisuals';
import '../styles/pages/blog.css';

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
      <section className="phero nx">
        <div className="wrap">
          <Link to="/blog" className="back">← Back to Blog</Link>
          <div className="phero-in is-solo">
            <div>
              <p className="eyebrow">{article.category}</p>
              <h1 className="h1 post-h1">
                {noDash(article.title)}
              </h1>
              <div className="post-meta">
                <span>{article.dateDisplay}</span>
                <span>{article.readTime}</span>
                <Link to="/mohammed-rahil-azeez">By Mohammed Rahil Azeez</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ARTICLE BODY ─────────────────────────────────────────── */}
      <section className="sec nx">
        <div className="wrap">
          <article className="post">

            {/* Table of contents (layout contained to avoid font/hydration CLS) */}
            <nav aria-label="Table of contents" className="post-toc">
              <div className="post-toc-k">
                In this article
              </div>
              <ol>
                {article.sections.map((sec) => (
                  <li key={sec.id}>
                    <a href={`#${sec.id}`}>
                      {noDash(sec.heading)}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="post-main">
              {/* Verified visual example */}
              <div className="panel post-proof">
                <div className="post-proof-top">
                  <span className="panel-k">
                    {`PRODUCTION EXAMPLE IN PRACTICE · ${proofVisual.client}`}
                  </span>
                  <Link to={proofVisual.to} className="tlink">
                    Inspect Build <Arr />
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
                <p className="fine">
                  {noDash(proofVisual.caption)}
                </p>
              </div>

              {/* Article sections */}
              {article.sections.map((sec) => (
                <section id={sec.id} key={sec.id} className="post-sec">
                  <h2>
                    {noDash(sec.heading)}
                  </h2>
                  <div
                    className="cx-article-body"
                    dangerouslySetInnerHTML={{ __html: sec.body }}
                  />
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* ── RELATED SERVICES ─────────────────────────────────────── */}
      {relatedServices.length > 0 && (
        <section className="sec sec-tint nx">
          <div className="wrap">
            <div className="post-label"><SecLabel n="+">Explore Related Systems</SecLabel></div>
            <div className="linkgrid">
              {relatedServices.map((svc) => (
                <Link key={svc.slug} to={`/services/${svc.slug}`}>{svc.title}<Arr /></Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── RELATED ARTICLES ─────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="sec nx">
          <div className="wrap">
            <div className="post-label"><SecLabel>Related Reads</SecLabel></div>
            <div className="pts pts-2">
              {related.map((rel) => (
                <Link key={rel.slug} to={`/blog/${rel.slug}`} className="pt">
                  <span className="pt-k post-rel-k">{rel.category}</span>
                  <h3 className="pt-t">
                    {noDash(rel.title)}
                  </h3>
                  <p>
                    {noDash(rel.excerpt)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="cta nx">
        <div className="wrap">
          <SecLabel>Build with Creativals</SecLabel>
          <h2 className="h2 h2-xl">
            Ready to build something<br />
            <span className="dim">that actually scales?</span>
          </h2>
          <p className="lede">
            We turn architecture decisions into deployed, revenue-generating systems. Strategy, code, and growth, unified.
          </p>
          <div className="cta-row">
            <a
              href={waLink(`Hi! I just read your article "${article.title}" and would like to discuss a project.`)}
              target="_blank"
              rel="noreferrer"
              data-track-location={`blog_article_cta:${article.slug}`}
              className="btn btn-paper"
            >
              Get Free Growth Audit <Arr />
            </a>
            <Link to="/pricing" className="btn btn-ghost">
              Compare Plans &amp; Pricing <Arr />
            </Link>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer"
              data-track-location={`blog_article_calendly:${article.slug}`}
              className="btn btn-ghost"
            >
              Book 30-Min Call <Arr />
            </a>
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </>
  );
};

export default BlogArticleTemplate;
