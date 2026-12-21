import { useSyncExternalStore } from 'react';

export const MARKET_STORAGE_KEY = 'cx_market_pref';
const MARKET_CHANGE_EVENT = 'cx-market-change';

export const MARKET_OPTIONS = [
  { code: 'global', path: '/', label: 'Global', shortLabel: 'Global', currency: 'USD $', pricingKey: 'global' },
  { code: 'in', path: '/in', label: 'India (₹)', shortLabel: 'IN ₹', currency: 'INR ₹', pricingKey: 'india' },
  { code: 'us', path: '/us', label: 'USA ($)', shortLabel: 'US $', currency: 'USD $', pricingKey: 'global' },
  { code: 'uk', path: '/uk', label: 'UK (£)', shortLabel: 'UK £', currency: 'GBP £', pricingKey: 'uk' },
  { code: 'ca', path: '/ca', label: 'Canada (C$)', shortLabel: 'CA $', currency: 'CAD $', pricingKey: 'canada' },
  { code: 'ae', path: '/ae', label: 'UAE (AED)', shortLabel: 'AE', currency: 'AED', pricingKey: 'uae' },
];

export const PRICING_KEY_BY_MARKET = {
  global: 'global',
  in: 'india',
  us: 'global',
  uk: 'uk',
  ca: 'canada',
  ae: 'uae',
};

export function readStoredMarket() {
  if (typeof window === 'undefined') return 'global';
  try {
    const val = window.localStorage.getItem(MARKET_STORAGE_KEY);
    return val && PRICING_KEY_BY_MARKET[val] ? val : 'global';
  } catch {
    return 'global';
  }
}

export function saveMarketPreference(code) {
  if (typeof window === 'undefined') return;
  try {
    const safe = PRICING_KEY_BY_MARKET[code] ? code : 'global';
    window.localStorage.setItem(MARKET_STORAGE_KEY, safe);
    window.dispatchEvent(new Event(MARKET_CHANGE_EVENT));
  } catch {
    // Ignore storage quota or private-browsing blocks
  }
}

function subscribeMarket(callback) {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (e) => {
    if (!e || !e.key || e.key === MARKET_STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(MARKET_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(MARKET_CHANGE_EVENT, callback);
  };
}

export function useMarketPreference(initialCode = 'global') {
  const marketCode = useSyncExternalStore(
    subscribeMarket,
    () => readStoredMarket() || initialCode,
    () => initialCode
  );

  const updateMarket = (code) => {
    saveMarketPreference(code);
  };

  return [marketCode, updateMarket];
}
