import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { WA_INDIA } from '../components/ui/primitives';
import { Arr, Dot } from '../components/ui/ds';
import '../styles/pages/tools.css';

const NotFoundPage = () => {
  useSEO({
    title: 'Page Not Found | Creativals',
    description: 'This page does not exist. Explore Creativals growth systems instead.',
    noindex: true,
    robotsContent: 'noindex, nofollow',
  });

  return (
    <section className="phero nf nx">
      <div className="wrap phero-in is-solo">
        <div>
          <p className="eyebrow">Error 404 · Page not found</p>
          <h1 className="h1">
            This page <br />
            <em>ghosted you<Dot /></em>
          </h1>
          <p className="lede">
            Unlike your leads, we can fix this in one click. The page you're looking for moved, was renamed, or never
            existed.
          </p>
          <div className="phero-cta">
            <Link to="/" className="btn btn-ink">Back to home <Arr /></Link>
            <Link to="/services" className="btn btn-line">Browse services</Link>
            <a href={WA_INDIA} target="_blank" rel="noreferrer" className="btn btn-line">Get Free Audit</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
