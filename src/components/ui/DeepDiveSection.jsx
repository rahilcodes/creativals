import React from 'react';
import { Link } from 'react-router-dom';
import { Arr, EndDot, Rv, SecLabel, noDash } from './ds';

/** Shared strategy & scope deep-dive section used by service and industry detail templates. */
const DeepDiveSection = ({ deepDive, secNum = '04B', label = 'Strategy & Scope', tone = 'sec-tint' }) => {
  if (!deepDive) return null;
  return (
    <section className={`sec ${tone} nx`.replace(/\s+/g, ' ')}>
      <div className="wrap">
        <Rv as="header" className="sec-head">
          <SecLabel n={secNum}>{label}</SecLabel>
          <h2 className="h2"><EndDot>{deepDive.heading}</EndDot></h2>
          <div className="sec-side">
            <p className="lede">{noDash(deepDive.intro)}</p>
          </div>
        </Rv>
        <div className="pts pts-2">
          {deepDive.blocks.map((b) => (
            <Rv className="pt" key={b.title}>
              <h3 className="pt-t">{noDash(b.title)}</h3>
              <p>{noDash(b.body)}</p>
            </Rv>
          ))}
        </div>
        {Array.isArray(deepDive.links) && deepDive.links.length > 0 && (
          <Rv className="more">
            <span className="more-l">Related guides:</span>
            {deepDive.links.map((lnk) => (
              <Link key={lnk.to} to={lnk.to}>{noDash(lnk.label)}<Arr /></Link>
            ))}
          </Rv>
        )}
      </div>
    </section>
  );
};

export default DeepDiveSection;
