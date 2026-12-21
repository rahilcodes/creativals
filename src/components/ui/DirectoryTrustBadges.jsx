import React from 'react';
import { DIRECTORY_PROFILES } from '../../config/organization';
import { mono } from './primitives';

const DirectoryTrustBadges = ({ dark = false, compact = false }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
    {DIRECTORY_PROFILES.map((dir) => (
      <a
        key={dir.name}
        href={dir.url}
        target="_blank"
        rel="noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: compact ? '6px 12px' : '8px 14px',
          borderRadius: 6,
          border: dark ? '1px solid rgba(255,216,77,.48)' : '1.5px solid #17151A',
          background: dark ? 'rgba(23,21,26,.38)' : '#FFFFFF',
          color: dark ? '#F4F2EC' : '#17151A',
          textDecoration: 'none',
          ...mono({ fontSize: 11.5, fontWeight: 700, letterSpacing: '.03em' }),
        }}
      >
        <span style={{ color: dark ? '#FFD84D' : 'var(--indigo)', fontWeight: 900 }}>{`${dir.rating}★`}</span>
        <span>{`${dir.name} (${dir.reviews} verified reviews)`}</span>
        <span aria-hidden="true" style={{ opacity: .75 }}>↗</span>
      </a>
    ))}
  </div>
);

export default DirectoryTrustBadges;
