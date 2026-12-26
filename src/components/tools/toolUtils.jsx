/* eslint-disable react-refresh/only-export-components -- shared tool helpers and UI primitives are intentionally colocated */
import { useCallback, useEffect, useState } from 'react';

export const CURRENCIES = {
  INR: { code: 'INR', symbol: '₹', locale: 'en-IN', defaultSpend: 60000, defaultCpc: 28, defaultAov: 4500 },
  USD: { code: 'USD', symbol: '$', locale: 'en-US', defaultSpend: 3000, defaultCpc: 2.5, defaultAov: 180 },
  GBP: { code: 'GBP', symbol: '£', locale: 'en-GB', defaultSpend: 2500, defaultCpc: 2.0, defaultAov: 150 },
  AUD: { code: 'AUD', symbol: 'A$', locale: 'en-AU', defaultSpend: 3500, defaultCpc: 2.4, defaultAov: 200 },
  AED: { code: 'AED', symbol: 'AED ', locale: 'en-AE', defaultSpend: 10000, defaultCpc: 6.5, defaultAov: 600 },
};

export function formatMoney(value, currencyCode = 'INR') {
  const cur = CURRENCIES[currencyCode] || CURRENCIES.INR;
  const num = Number.isFinite(Number(value)) ? Number(value) : 0;
  const abs = Math.abs(Math.round(num));
  const formatted = abs.toLocaleString(cur.locale);
  return num < 0 ? `-${cur.symbol}${formatted}` : `${cur.symbol}${formatted}`;
}

export function formatNumber(value, decimals = 0) {
  const num = Number.isFinite(Number(value)) ? Number(value) : 0;
  if (decimals > 0) {
    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }
  return Math.round(num).toLocaleString('en-US');
}

export function clampNum(val, min = 0, max = 1e9) {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

export function readInitialToolState(defaults) {
  if (typeof window === 'undefined') return { ...defaults };
  try {
    const params = new URLSearchParams(window.location.search);
    const next = { ...defaults };
    for (const [k, defVal] of Object.entries(defaults)) {
      if (!params.has(k)) continue;
      const raw = params.get(k);
      if (typeof defVal === 'number') {
        const parsed = Number(raw);
        if (Number.isFinite(parsed)) next[k] = parsed;
      } else if (typeof defVal === 'boolean') {
        next[k] = raw === '1' || raw === 'true';
      } else if (typeof defVal === 'string') {
        next[k] = raw;
      }
    }
    return next;
  } catch {
    return { ...defaults };
  }
}

export function useToolQueryState(defaults) {
  const [state, setState] = useState(() => readInitialToolState(defaults));

  useEffect(() => {
    setState(readInitialToolState(defaults));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(defaults)]);

  const update = useCallback((key, value) => {
    setState((prev) => ({ ...prev, [key]: value }));
  }, []);

  const reset = useCallback(() => {
    setState({ ...defaults });
    if (typeof window !== 'undefined') {
      try {
        window.history.replaceState({}, '', window.location.pathname);
      } catch {
        /* ignore history errors */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(defaults)]);

  const buildShareUrl = useCallback(() => {
    if (typeof window === 'undefined') return '';
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(state)) {
      if (v === defaults[k]) continue;
      if (typeof v === 'boolean') params.set(k, v ? '1' : '0');
      else if (v !== '' && v !== null && v !== undefined) params.set(k, String(v));
    }
    const qs = params.toString();
    return `${window.location.origin}${window.location.pathname}${qs ? `?${qs}` : ''}`;
  }, [state, defaults]);

  return { state, setState, update, reset, buildShareUrl };
}

export async function copyToClipboard(text) {
  if (typeof navigator === 'undefined' || !navigator.clipboard) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function CopyButton({ text, label = 'Copy Output', copiedLabel = 'Copied!', className = 'btn btn-sm btn-ink' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button type="button" onClick={handleCopy} className={className}>
      {copied ? copiedLabel : label}
    </button>
  );
}

export function ShareScenarioBar({ onCopyShare, onReset, extraActions }) {
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const url = onCopyShare();
    if (!url) return;
    if (typeof window !== 'undefined') {
      try {
        window.history.replaceState({}, '', url);
      } catch {
        /* ignore */
      }
    }
    const ok = await copyToClipboard(url);
    if (ok) {
      setShared(true);
      setTimeout(() => setShared(false), 2200);
    }
  };

  return (
    <div className="tl-bar">
      <div className="fine">
        Instant browser math · Zero data stored
      </div>
      <div className="tl-acts">
        {extraActions}
        <button type="button" onClick={handleShare} className="btn btn-sm btn-line">
          {shared ? 'Scenario Link Copied!' : 'Copy Shareable Link'}
        </button>
        <button type="button" onClick={onReset} className="btn btn-sm btn-line">
          Reset Defaults
        </button>
      </div>
    </div>
  );
}

/* A figure inside the navy result panel. `accent` colours the label only. */
export function MetricTile({ label, value, accent = 'var(--sun)', sub }) {
  return (
    <div className="tl-tile">
      <div className="tl-tile-l" style={{ color: accent }}>
        {label}
      </div>
      <div className="tl-tile-v">
        {value}
      </div>
      {sub && (
        <div className="tl-tile-s">
          {sub}
        </div>
      )}
    </div>
  );
}

export function OutputCodeBox({ title, code, filename }) {
  const handleDownload = () => {
    if (typeof window === 'undefined' || !filename) return;
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="panel tl-code">
      <div className="tl-out-top">
        <span className="panel-k">
          {title}
        </span>
        <div className="tl-acts">
          <CopyButton text={code} label="Copy Code" copiedLabel="Copied!" />
          {filename && (
            <button type="button" onClick={handleDownload} className="btn btn-sm btn-line">
              {`Download ${filename}`}
            </button>
          )}
        </div>
      </div>
      <pre>
        {code}
      </pre>
    </div>
  );
}
