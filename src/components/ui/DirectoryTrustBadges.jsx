import React from 'react';
import { DIRECTORY_PROFILES } from '../../config/organization';

/* Independent directory ratings as pill links. `dark` is for use on the
   indigo closing band. Data comes from the central org config only. */
const DirectoryTrustBadges = ({ dark = false }) => (
  <div className={`ratings${dark ? ' on-brand' : ''}`}>
    {DIRECTORY_PROFILES.map((dir) => (
      <a key={dir.name} className="rating" href={dir.url} target="_blank" rel="noreferrer">
        <span className="rating-score">{`${dir.rating}★`}</span>
        <span>{`${dir.name} (${dir.reviews} verified reviews)`}</span>
        <span aria-hidden="true">↗</span>
      </a>
    ))}
  </div>
);

export default DirectoryTrustBadges;
