// ─── Blog articles — unified data ────────────────────────────────────────────
// Combines article batches and exposes lookup helpers consumed by
// BlogArticlePage.jsx and scripts/routes.js (sitemap + prerender).

import { article1, article2, article3 } from './blogArticlesBatch1.js';
import { article4, article5, article6 } from './blogArticlesBatch2.js';
import { article7, article8, article9, article10 } from './blogArticlesBatch3.js';
import { article11 } from './blogArticlesBatch4.js';

const allArticles = [
  article1,
  article2,
  article3,
  article4,
  article5,
  article6,
  article7,
  article8,
  article9,
  article10,
  article11,
];

export const getArticleBySlug = (slug) => allArticles.find((a) => a.slug === slug) || null;
export const getAllArticles = () => allArticles;
export default allArticles;
