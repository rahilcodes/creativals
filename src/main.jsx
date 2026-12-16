import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { preloadActiveRouteChunk } from './routeLoaders.js';

const rootEl = document.getElementById('root');

// Hydrate prerendered HTML cleanly (reusing existing DOM so Mobile LCP doesn't reset
// to JS-parse time), falling back to createRoot for dev/empty SPA shell.
preloadActiveRouteChunk(window.location.pathname).then(
  (chunkReady) => {
    const tree = (
      <StrictMode>
        <App />
      </StrictMode>
    );
    if (rootEl && rootEl.firstElementChild) {
      // Preserve prerendered static HTML cleanly if a transient network glitch
      // prevented active route chunk resolution, preventing Suspense fallback CLS.
      if (chunkReady) hydrateRoot(rootEl, tree);
    } else if (rootEl) {
      createRoot(rootEl).render(tree);
    }
  },
  () => {
    if (rootEl && !rootEl.firstElementChild) {
      createRoot(rootEl).render(
        <StrictMode>
          <App />
        </StrictMode>
      );
    }
  }
);
