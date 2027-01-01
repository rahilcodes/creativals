import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { getAllArticles } from '../data/blogArticles';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import { CasePreviewFrame } from '../components/visuals/ArchitectureVisuals';
import { PROOF_FACTS } from '../config/organization';
import '../styles/pages/blog.css';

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
      {/* 1. HERO */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">Creativals Insights &amp; Playbooks</p>
            <h1 className="h1">
              Engineering, <br />
              <em>growth &amp; code<Dot /></em>
            </h1>
            <p className="lede">
              Deep-dive technical guides on global and local SEO, custom WordPress and web architecture, e-commerce conversion engines, and AI automation workflows.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FEATURED ARTICLE */}
      {featuredPost && (
        <section className="sec sec-tint nx">
          <div className="wrap">
            <SecLabel n="01">Featured Breakdown</SecLabel>
            <div className="duo blog-feat" style={{ alignItems: 'center', marginTop: 22 }}>
              <Rv>
                <div className="post-meta">
                  <span className="tag">{featuredPost.tag || 'FEATURED GUIDE'}</span>
                  <span>{`${featuredPost.readTime} · ${featuredPost.dateDisplay || featuredPost.date}`}</span>
                </div>
                <h2 className="h2 h2-sm">
                  {noDash(featuredPost.title)}
                </h2>
                <p className="lede">
                  {noDash(featuredPost.excerpt)}
                </p>
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="btn btn-ink"
                >
                  Read Full Article <Arr />
                </Link>
              </Rv>

              <Rv className="panel blog-feat-side">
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
                  <div className="panel-k">
                    Key takeaways inside
                  </div>
                  <ul className="ticks">
                    <li>Cross-Platform vs Native cost comparisons for 2026.</li>
                    <li>Scalable Node.js, React &amp; WordPress architecture blueprints.</li>
                    <li>WhatsApp lead integration &amp; direct CRM connection.</li>
                  </ul>
                </div>
              </Rv>
            </div>
          </div>
        </section>
      )}

      {/* 3. ARTICLES GRID */}
      <section className="sec nx">
        <div className="wrap">
          <SecLabel n="02">Latest Insights</SecLabel>

          {/* Category filter */}
          <div className="filters" role="tablist" aria-label="Filter articles by category" style={{ marginTop: 22 }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={activeCategory === cat ? 'is-on' : undefined}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles */}
          <div className="pts">
            {filteredArticles.map((article) => (
              <div className="pt blog-card" key={article.id}>
                <div className="blog-card-top">
                  <span className="pt-k">{article.category}</span>
                  <span className="blog-card-time">{article.readTime}</span>
                </div>
                <h3 className="pt-t">
                  {noDash(article.title)}
                </h3>
                <p>
                  {noDash(article.excerpt)}
                </p>
                <Link
                  to={`/blog/${article.slug}`}
                  className="tlink"
                >
                  Read Full Article <Arr />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION */}
      <section className="cta nx">
        <div className="wrap">
          <SecLabel>Build with Creativals</SecLabel>
          <h2 className="h2 h2-xl">
            Need a custom web or app system<br />
            <span className="dim">built for your business?</span>
          </h2>
          <p className="lede">
            From high-converting custom websites to complex mobile apps and web portals, we build systems that scale.
          </p>
          <div className="cta-row">
            <a href={waLink('Hi! I visited your blog and want to consult on a web/app development project.')} target="_blank" rel="noreferrer" className="btn btn-paper">
              Get Free Growth Audit <Arr />
            </a>
            <Link to="/services" className="btn btn-ghost">{`Explore All ${PROOF_FACTS.serviceCount} Services `}<Arr /></Link>
            <Link to="/pricing" className="btn btn-ghost">Compare Pricing Plans <Arr /></Link>
          </div>
          <div className="blog-links">
            <Link to="/digital-marketing-agency-hyderabad" className="tlink on-brand">Digital Marketing Agency Hyderabad</Link>
            <Link to="/seo-company-hyderabad" className="tlink on-brand">SEO Company Hyderabad</Link>
            <Link to="/website-development-company-hyderabad" className="tlink on-brand">Web Development Hyderabad</Link>
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </>
  );
};

export default BlogPage;
