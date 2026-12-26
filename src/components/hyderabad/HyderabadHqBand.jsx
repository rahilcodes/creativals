import React from 'react';
import { Link } from 'react-router-dom';
import { Arr, Dot, Rv, SecLabel } from '../ui/ds';
import { ORG, FULL_ADDRESS, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL } from '../../config/organization';
import '../../styles/pages/hubs.css';

/**
 * Shared Kondapur, Hyderabad HQ NAP + interactive Map band used across
 * Creativals' dedicated Hyderabad location landing pages.
 */
const HyderabadHqBand = ({ secNum = '03', contextNote }) => (
  <section className="sec sec-lav nx">
    <div className="wrap">
      <Rv className="hb-label"><SecLabel n={secNum}>Visit Kondapur HQ</SecLabel></Rv>
      <div className="duo">
        <Rv className="panel">
          <div className="panel-k">OFFICIAL HEADQUARTERS, HYDERABAD</div>
          <h2 className="h2 h2-sm">Meet the team in Kondapur<Dot /></h2>
          {contextNote && (
            <p style={{ marginTop: 14 }}>{contextNote}</p>
          )}
          <address className="hb-addr">
            <strong>{ORG.name}</strong><br />
            {FULL_ADDRESS}
          </address>
          <div className="fine">MON–SAT · 10:00 AM – 7:00 PM IST · +91 799 700 1700</div>
          <div className="hb-acts">
            <a className="btn btn-ink" href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Google Maps Directions <Arr />
            </a>
            <Link className="btn btn-line" to="/contact">Book Audit Form <Arr /></Link>
          </div>
        </Rv>
        <Rv className="hb-map">
          <iframe
            src={MAPS_EMBED_URL}
            title={`${ORG.name} — Kondapur, Hyderabad HQ Map`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Rv>
      </div>
    </div>
  </section>
);

export default HyderabadHqBand;
