import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { AppRoutes } from './App';
import { preloadActiveRouteChunk } from './routeLoaders';
// Re-exported so the prerender script can map a route to its page chunk
// (the source module cannot be imported by plain Node).
export { resolveRouteKey } from './routeLoaders';
import {
  createHeadCollector,
  HeadCollectorProvider,
} from './context/HeadCollectorContext';

export async function renderRoute(url) {
  const cleanUrl = (url || '/').split('?')[0].split('#')[0] || '/';
  await preloadActiveRouteChunk(cleanUrl);
  const collector = createHeadCollector();
  const html = renderToString(
    <StaticRouter location={cleanUrl}>
      <HeadCollectorProvider collector={collector}>
        <AppRoutes />
      </HeadCollectorProvider>
    </StaticRouter>
  );
  return { html, head: collector.getState() };
}
