/* eslint-disable react-refresh/only-export-components -- context provider and hook/factory are colocated */
import React, { createContext, useContext } from 'react';

const HeadCollectorContext = createContext(null);

export function createHeadCollector() {
  const state = {
    title: '',
    description: '',
    keywords: '',
    abstract: '',
    image: '',
    ogLocale: '',
    ogAlt: '',
    ogType: 'website',
    ogUrl: '',
    noindex: false,
    robotsContent: '',
    alternates: null,
    canonical: '',
    dynamicSchema: null,
    breadcrumbSchema: null,
  };

  return {
    getState: () => state,
    push: (patch) => {
      if (patch && typeof patch === 'object') {
        Object.assign(state, patch);
      }
    },
  };
}

export function HeadCollectorProvider({ collector, children }) {
  return (
    <HeadCollectorContext.Provider value={collector ? collector.push : null}>
      {children}
    </HeadCollectorContext.Provider>
  );
}

export function useHeadCollector() {
  return useContext(HeadCollectorContext);
}
