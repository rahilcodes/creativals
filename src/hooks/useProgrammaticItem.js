import { useEffect, useState } from 'react';
import { getPreloadedItem, hasCollectionSlug, loadItem } from '../data/programmaticLoader';

export function useProgrammaticItem(collection, slug) {
  const preloaded = slug ? getPreloadedItem(collection, slug) : null;
  const [fetched, setFetched] = useState(null);
  const exists = Boolean(slug && hasCollectionSlug(collection, slug));

  useEffect(() => {
    let cancelled = false;
    if (!preloaded && exists && slug) {
      loadItem(collection, slug).then((res) => {
        if (!cancelled && res) setFetched({ collection, slug, data: res });
      });
    }
    return () => {
      cancelled = true;
    };
  }, [collection, slug, preloaded, exists]);

  const item =
    preloaded ||
    (fetched && fetched.collection === collection && fetched.slug === slug ? fetched.data : null);

  return { item, exists };
}
