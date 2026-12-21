import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { getAllArticles } from '../data/blogArticles';
import { Reveal, SecNum, waLink, mono } from '../components/ui/primitives';
import { CasePreviewFrame } from '../components/visuals/ArchitectureVisuals';

const ARTICLES = getAllArticles();
const CATEGORIES = ['All', ...new Set(ARTICLES.map((a) => a.category))];

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  useSEO({
    title: 'Digital Marketing, Web Dev & SEO Blog | Creativals',
    description: 'Engineering, SEO, custom WordPress, Shopify conversion, and AI growth playbooks from Creativals — serving global brands and India markets.',
    keywords: 'digital marketing blog, technical seo guides, custom web development blog, shopify vs woocommerce, hyderabad seo guides',
  });

  const filteredArticles = activeCategory === 'All' 
    ? ARTICLES 
    : ARTICLES.filter(a => a.category === activeCategory);

  const featuredPost = ARTICLES.find(a => a.featured);

  return (
    <>
      {/* 1. HERO SECTION — Dark Ink */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC', borderBottom: '4px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal immediate>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 })}>
              Creativals Insights & Playbooks
            </div>
          </Reveal>
          <Reveal immediate>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 28, maxWidth: 840 }}>
              Engineering,<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>growth & code.</span>
            </h1>
          </Reveal>
          <Reveal immediate>
            <p style={{ margin: 0, maxWidth: 620, fontSize: 18, lineHeight: 1.6, color: 'rgba(244,242,236,.85)' }}>
              Deep-dive technical guides on global and local SEO, custom WordPress and web architecture, e-commerce conversion engines, and AI automation workflows.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. FEATURED ARTICLE SECTION — Yellow Banner */}
      {featuredPost && (
        <section style={{ background: '#FFD84D', color: '#17151A', borderBottom: '4px solid #17151A' }}>
          <div className="cx-wrap cx-section">
            <Reveal><SecNum n="01" label="Featured Breakdown" yellow /></Reveal>
            <div className="cx-grid2" style={{ alignItems: 'center', gap: 48 }}>
              <Reveal delay={60}>
                <div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
                    <span className="cx-tag cx-tag-ink">{featuredPost.tag || 'FEATURED GUIDE'}</span>
                    <span style={mono({ fontSize: 12, fontWeight: 700 })}>{`${featuredPost.readTime} · ${featuredPost.dateDisplay || featuredPost.date}`}</span>
                  </div>
                  <h2 className="cx-display cx-h2" style={{ marginBottom: 20, color: '#17151A' }}>
                    {featuredPost.title}
                  </h2>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: 'rgba(23,21,26,.85)', marginBottom: 28 }}>
                    {featuredPost.excerpt}
                  </p>
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="cx-btn cx-btn-ink"
                  >
                    Read Full Article →
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div style={{ background: '#17151A', color: '#F4F2EC', padding: 24, borderRadius: 16, border: '2px solid #17151A', display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <CasePreviewFrame
                    screenshotUrl="/work/learniz-desktop.webp"
                    mobileScreenshotUrl="/work/learniz-mobile.webp"
                    domain="learniz.in"
                    creditVerified
                    clientName="Learniz Platform"
                    categoryTag="FEATURED SOFTWARE BUILD"
                    highlightStat="Production React UI"
                  />
                  <div>
                    <div style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 8 })}>
                      Key takeaways inside
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.7, color: 'rgba(244,242,236,.85)' }}>
                      <li>Cross-Platform vs Native cost comparisons for 2026.</li>
                      <li>Scalable Node.js, React &amp; WordPress architecture blueprints.</li>
                      <li>WhatsApp lead integration &amp; direct CRM connection.</li>
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* 3. ARTICLES GRID — Cream Section */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Latest Insights" /></Reveal>

          {/* Category Underline Tabs */}
          <div className="cx-underline-tabs" role="tablist" aria-label="Filter articles by category" style={{ marginBottom: 42 }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`cx-underline-tab${activeCategory === cat ? ' is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="cx-grid3">
            {filteredArticles.map((article, index) => (
              <Reveal key={article.id} delay={index * 90}>
                <div
                  className="cx-card"
                  style={{
                    height: '100%',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    background: '#FFFFFF',
                    border: '2px solid #17151A',
                    borderRadius: 16,
                    padding: 28,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                      <span className="cx-tag cx-tag-indigo">{article.category}</span>
                      <span style={mono({ fontSize: 11, color: 'rgba(23,21,26,.6)' })}>{article.readTime}</span>
                    </div>
                    <h3 style={{ fontSize: 20, fontWeight: 800, margin: '0 0 14px', lineHeight: 1.35, letterSpacing: '-0.01em' }}>
                      {article.title}
                    </h3>
                    <p style={{ margin: '0 0 24px', fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.72)' }}>
                      {article.excerpt}
                    </p>
                  </div>

                  <Link
                    to={`/blog/${article.slug}`}
                    className="cx-flink"
                    style={{ fontWeight: 700, fontSize: 14, color: 'var(--indigo)' }}
                  >
                    Read Full Article →
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION — Dark Ink */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section" style={{ textAlign: 'center' }}>
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 24 })}>
              Build with Creativals
            </div>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2-xl" style={{ marginBottom: 20 }}>
              Need a custom web or app system<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>built for your business?</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p style={{ margin: '0 auto 36px', maxWidth: 520, fontSize: 17, lineHeight: 1.6, color: 'rgba(244,242,236,.75)' }}>
              From high-converting custom websites to complex mobile apps and web portals, we build systems that scale.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
                <a href={waLink('Hi! I visited your blog and want to consult on a web/app development project.')} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-yellow">
                  Get Free Growth Audit →
                </a>
                <Link to="/services" className="cx-btn cx-btn-lg cx-btn-outline-cream">Explore All 36 Services →</Link>
                <Link to="/pricing" className="cx-btn cx-btn-lg cx-btn-outline-cream">Compare Pricing Plans →</Link>
              </div>
              <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', justifyContent: 'center', fontSize: 13.5 }}>
                <Link to="/digital-marketing-agency-hyderabad" style={{ color: '#FFD84D', textDecoration: 'underline', textUnderlineOffset: 3 }}>Digital Marketing Agency Hyderabad</Link>
                <Link to="/seo-company-hyderabad" style={{ color: '#FFD84D', textDecoration: 'underline', textUnderlineOffset: 3 }}>SEO Company Hyderabad</Link>
                <Link to="/website-development-company-hyderabad" style={{ color: '#FFD84D', textDecoration: 'underline', textUnderlineOffset: 3 }}>Web Development Hyderabad</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default BlogPage;
