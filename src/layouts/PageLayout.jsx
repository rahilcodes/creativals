import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { trackConversionLinkClick, trackEvent } from '../components/ui/primitives';
import { captureAttribution } from '../utils/leadPipeline';
import { useBreadcrumbSchema } from '../hooks/useBreadcrumbSchema';
import { useCanonical } from '../hooks/useCanonical';

const PageLayout = ({ children }) => {
  const { pathname, search } = useLocation();
  useBreadcrumbSchema(); // BreadcrumbList JSON-LD on every page
  useCanonical(); // <link rel="canonical"> on every page

  useEffect(() => {
    captureAttribution();
  }, [pathname, search]);

  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin === 'https://calendly.com' && e.data?.event === 'calendly.event_scheduled') {
        trackEvent('calendly_booking_confirmed', { page_path: window.location.pathname });
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <div className="min-h-screen" onClick={trackConversionLinkClick}>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default PageLayout;
