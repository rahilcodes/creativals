import React from 'react';
import { Link } from 'react-router-dom';
import { Marquee, WA_INDIA, WA_USA, mono } from './ui/primitives';
import { ORG, FULL_ADDRESS, MAPS_DIRECTIONS_URL, PROOF_FACTS } from '../config/organization';

const Footer = () => {
  return (
    <footer data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC', position: 'relative', overflow: 'hidden' }}>
      {/* reverse marquee band */}
      <div style={{ background: '#FFD84D', color: '#17151A', borderBottom: '4px solid #17151A' }}>
        <Marquee speed={20} reverse segStyle={{ gap: 30, paddingRight: 30, fontWeight: 900, fontStretch: '122%', textTransform: 'uppercase', fontSize: 19, padding: '14px 30px 14px 0' }}>
          <span>Stop scrolling. Start scaling.</span><span>→</span>
          <span>Your competitors already called us.</span><span>→</span>
          <span>Okay, not all of them. Yet.</span><span>→</span>
        </Marquee>
      </div>

      <div className="cx-wrap" style={{ paddingTop: 74 }}>
        {/* top row: statement + offices */}
        <div className="cx-foot-top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 50, paddingBottom: 56, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 460px', minWidth: 0 }}>
            <div style={{ fontWeight: 900, fontStretch: '122%', textTransform: 'uppercase', fontSize: 'clamp(30px,3.4vw,44px)', lineHeight: .95, letterSpacing: '-0.02em', marginBottom: 18, maxWidth: 780 }}>
              Let's make your<br />competitors <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>nervous.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <a href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="footer_top" className="cx-btn cx-btn-yellow" style={{ padding: '16px 26px', fontSize: 13 }}>WhatsApp us →</a>
              <span style={mono({ fontSize: 11.5, letterSpacing: '.08em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(244,242,236,.86)' })}>
                <span style={{ width: 7, height: 7, borderRadius: 2, background: '#3DDC84' }} />
                Systems online · leads flowing
              </span>
            </div>
          </div>
          <div className="cx-foot-offices" style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end', flex: 'none' }}>
            <div style={mono({ fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(244,242,236,.82)' })}>1 HQ · Global Delivery Across Time Zones</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              {[
                { cc: 'IN', to: '/in' },
                { cc: 'US', to: '/us' },
                { cc: 'UK', to: '/uk' },
                { cc: 'CA', to: '/ca' },
                { cc: 'AE', to: '/ae' },
                { cc: 'AU', to: '/au' },
                { cc: 'MY', to: '/my' },
                { cc: 'GY', to: '/gy' },
                { cc: 'FL', to: '/fl' },
                { cc: 'ALL →', to: '/locations' },
              ].map((m) => (
                <Link key={m.cc} to={m.to} className="cx-office-pill cx-flink" style={mono({ fontSize: 11, fontWeight: 600, border: '1px solid rgba(244,242,236,.35)', borderRadius: 4, padding: '6px 11px', textDecoration: 'none' })}>{m.cc}</Link>
              ))}
            </div>
            <div style={mono({ fontSize: 11.5, letterSpacing: '.1em', color: 'rgba(244,242,236,.8)' })}>HYD HQ · 9 MARKET HUBS + 69 LOCATIONS LIVE</div>
          </div>
        </div>

        {/* link columns */}
        <div
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px 56px',
            paddingBottom: 56, paddingTop: 52,
            borderTop: '1px solid rgba(244,242,236,.15)', borderBottom: '1px solid rgba(244,242,236,.15)',
          }}
        >
          <div>
            <div style={mono({ fontSize: 11.5, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(244,242,236,.8)', marginBottom: 20 })}>The honest pitch</div>
            <p style={{ margin: '0 0 22px', fontSize: 15, lineHeight: 1.6, color: 'rgba(244,242,236,.84)', maxWidth: 300 }}>
              We build systems that scale businesses — not just run ads. Strategy, tech, and creative, unified.
              Yes, we built this website too. <span style={{ color: '#FFD84D' }}>Notice how you're still reading?</span>
            </p>
              <div style={mono({ fontSize: 12, letterSpacing: '.1em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 14 })}>192+ brands served · 7 countries · Est. 2019</div>
            <Link to="/mohammed-rahil-azeez" className="cx-flink" style={mono({ fontSize: 11.5, letterSpacing: '.08em', textTransform: 'uppercase' })}>
              Led by Mohammed Rahil Azeez →
            </Link>
            {ORG.sameAs?.length > 0 && (
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 18 }}>
                {ORG.sameAs.map((url) => {
                  const label = url.includes('instagram') ? 'Instagram'
                    : url.includes('linkedin') ? 'LinkedIn'
                    : url.includes('facebook') ? 'Facebook'
                    : url.includes('youtube') ? 'YouTube'
                    : url.includes('twitter') || url.includes('x.com') ? 'X'
                    : url.includes('goodfirms') ? 'GoodFirms'
                    : url.includes('themanifest') ? 'The Manifest'
                    : url.includes('designrush') ? 'DesignRush'
                    : 'Social';
                  return (
                    <a key={url} href={url} target="_blank" rel="noreferrer" className="cx-flink" style={mono({ fontSize: 11.5, color: 'rgba(244,242,236,.88)', textDecoration: 'underline', textUnderlineOffset: 3 })}>
                      {label}
                    </a>
                  );
                })}
                <a href="https://learn.creativals.com/" target="_blank" rel="noreferrer" className="cx-flink" style={mono({ fontSize: 11.5, color: '#FFD84D', textDecoration: 'underline', textUnderlineOffset: 3 })}>
                  Creativals Academy ↗
                </a>
              </div>
            )}
          </div>
          <div>
            <div style={mono({ fontSize: 11.5, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(244,242,236,.8)', marginBottom: 20 })}>Services &amp; Locations</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 15 }}>
              <Link to="/services/search-engine-optimization" className="cx-flink">SEO &amp; Organic Growth</Link>
              <Link to="/services/technical-seo" className="cx-flink">Technical SEO &amp; AI Search</Link>
              <Link to="/services/google-ads-ppc" className="cx-flink">Google Ads &amp; Paid Social</Link>
              <Link to="/services/custom-websites" className="cx-flink">Custom Web Development</Link>
              <Link to="/services/shopify-development" className="cx-flink">Shopify &amp; E-Commerce</Link>
              <Link to="/services/brand-identity" className="cx-flink">Branding &amp; Creative Design</Link>
              <Link to="/services/workflow-automations" className="cx-flink">AI &amp; CRM Automation</Link>
              <Link to="/services/hosting-server-ops" className="cx-flink">Website Maintenance &amp; Ops</Link>
              <Link to="/digital-marketing-agency-hyderabad" className="cx-flink">Digital Marketing Hyderabad</Link>
              <Link to="/seo-company-hyderabad" className="cx-flink">SEO Company Hyderabad</Link>
              <Link to="/website-development-company-hyderabad" className="cx-flink">Web Development Hyderabad</Link>
              <Link to="/services" className="cx-flink" style={{ color: '#FFD84D' }}>{`All ${PROOF_FACTS.serviceCount} services →`}</Link>
            </div>
          </div>
          <div>
            <div style={mono({ fontSize: 11.5, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(244,242,236,.8)', marginBottom: 20 })}>Company &amp; Industries</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 15 }}>
              <Link to="/about-us" className="cx-flink">About Us</Link>
              <Link to="/approach" className="cx-flink">Our Approach</Link>
              <Link to="/blog" className="cx-flink">Blog &amp; Insights</Link>
              <Link to="/case-studies" className="cx-flink">Case Studies</Link>
              <Link to="/clients" className="cx-flink">Verified Clients</Link>
              <Link to="/industries/healthcare" className="cx-flink">Healthcare Marketing</Link>
              <Link to="/industries/real-estate" className="cx-flink">Real Estate Marketing</Link>
              <Link to="/industries/schools-colleges" className="cx-flink">Education Marketing</Link>
              <Link to="/industries/ecommerce-brands" className="cx-flink">E-commerce Growth</Link>
              <Link to="/pricing" className="cx-flink">Pricing</Link>
              <Link to="/join-us" className="cx-flink">Careers</Link>
            </div>
          </div>
          <div>
            <div style={mono({ fontSize: 11.5, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(244,242,236,.8)', marginBottom: 20 })}>Get in touch</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontSize: 15 }}>
              <div>
                <div style={mono({ fontSize: 11, color: 'rgba(244,242,236,.8)', marginBottom: 4 })}>INDIA DESK (CALL / WHATSAPP)</div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                  <a href="tel:+917997001700" className="cx-flink" style={{ fontWeight: 700 }}>+91 799 700 1700</a>
                  <a href={WA_INDIA} target="_blank" rel="noreferrer" className="cx-flink" style={mono({ fontSize: 11, color: '#FFD84D' })}>[WA]</a>
                </div>
              </div>
              <div>
                <div style={mono({ fontSize: 11, color: 'rgba(244,242,236,.8)', marginBottom: 4 })}>USA DESK (CALL / WHATSAPP)</div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                  <a href="tel:+16286284743" className="cx-flink" style={{ fontWeight: 700 }}>+1 628 628 4743</a>
                  <a href={WA_USA} target="_blank" rel="noreferrer" className="cx-flink" style={mono({ fontSize: 11, color: '#FFD84D' })}>[WA]</a>
                </div>
              </div>
              <div>
                <div style={mono({ fontSize: 11, color: 'rgba(244,242,236,.8)', marginBottom: 4 })}>EMAIL</div>
                <a href="mailto:hello@creativals.com" className="cx-flink" style={{ fontWeight: 700 }}>hello@creativals.com</a>
              </div>
              <div>
                <div style={mono({ fontSize: 11, color: 'rgba(244,242,236,.8)', marginBottom: 4 })}>HQ — HYDERABAD</div>
                {/* Visible NAP (audit item 8) — address text comes from the central
                    org config only, never inline. */}
                <address style={{ fontStyle: 'normal', fontSize: 13.5, lineHeight: 1.55, color: 'rgba(244,242,236,.82)', maxWidth: 280 }}>
                  {`${ORG.name}, ${FULL_ADDRESS}`}
                </address>
                <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="cx-flink" style={mono({ fontSize: 11, letterSpacing: '.08em', color: '#FFD84D' })}>
                  GET DIRECTIONS →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* compact growth hubs, audits & free tools strip (internal PageRank flow) */}
        <div style={{ paddingTop: 28, paddingBottom: 28, borderBottom: '1px solid rgba(244,242,236,.15)' }}>
          <div style={mono({ fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(244,242,236,.72)', marginBottom: 14 })}>
            Growth Hubs, Audits &amp; Free Tools
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 20px', fontSize: 13.5 }}>
            {[
              { label: 'Client Results', to: '/results' },
              { label: 'India Growth Hub', to: '/digital-marketing-agency-india' },
              { label: 'Branding Hyderabad', to: '/branding-agency-hyderabad' },
              { label: 'Social Media Hyderabad', to: '/social-media-marketing-agency-hyderabad' },
              { label: 'Graphic Design Studio', to: '/graphic-design-agency-hyderabad' },
              { label: 'Small Business Marketing', to: '/digital-marketing-agency-for-small-businesses' },
              { label: 'Franchise SEO Audit', to: '/franchise-seo-audit' },
              { label: 'Google Ads Management', to: '/google-ads-management' },
              { label: 'Enterprise SEO Audit', to: '/enterprise-seo-audit' },
              { label: 'Page Experience Guide', to: '/google-page-experience-guide' },
              { label: 'Franchise Marketing Guide', to: '/franchise-marketing-guide' },
              { label: 'RFP Templates', to: '/request-for-proposal-rfp-templates' },
              { label: 'Ad ROI Calculator', to: '/tools/ad-budget-roi-calculator' },
              { label: 'SEO ROI Calculator', to: '/tools/seo-roi-calculator' },
              { label: 'All Free Tools', to: '/tools' },
              { label: 'Solutions', to: '/solutions' },
              { label: 'Guides', to: '/guides' },
              { label: 'Comparisons', to: '/compare' },
              { label: 'Playbooks', to: '/playbooks' },
              { label: 'Glossary', to: '/glossary' },
            ].map((item) => (
              <Link key={item.to} to={item.to} className="cx-flink" style={{ color: 'rgba(244,242,236,.84)' }}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* giant editorial wordmark */}
        <div className="cx-wordmark" aria-hidden="true" style={{ paddingBottom: 28 }}>
          {'CREATIVALS'.split('').map((ch, i) => (
            <span key={i}>{ch}</span>
          ))}
          <span style={{ color: '#FFD84D' }}>.</span>
        </div>

        {/* bottom bar */}
        <div className="cx-foot-bottom" style={mono({ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(244,242,236,.2)', fontSize: 12, letterSpacing: '.08em', color: 'rgba(244,242,236,.82)', flexWrap: 'wrap', gap: 14 })}>
          <span>© 2026 CREATIVALS — PERFORMANCE-DRIVEN DIGITAL GROWTH</span>
          <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
            <Link to="/privacy-policy" className="cx-flink" style={{ color: 'rgba(244,242,236,.82)' }}>PRIVACY</Link>
            <Link to="/terms-of-service" className="cx-flink" style={{ color: 'rgba(244,242,236,.82)' }}>TERMS</Link>
            <Link to="/contact" className="cx-flink" style={{ color: 'rgba(244,242,236,.82)' }}>SUPPORT</Link>
            <a href="#top" className="cx-flink" style={{ color: 'rgba(244,242,236,.82)' }} onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>BACK TO TOP ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
