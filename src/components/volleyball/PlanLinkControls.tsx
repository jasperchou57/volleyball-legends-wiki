"use client";

import { useEffect, useState, type ReactNode } from "react";

// Updating our own query must not remount a calculator that is still being edited.
export function usePlanUrl(href: string, { enabled, onWrite }: {
  enabled: boolean;
  onWrite?: (query: string) => void;
}) {
  useEffect(() => {
    if (!enabled) return;
    const current = new URL(window.location.href);
    const plan = new URL(href, current.origin);
    if (current.pathname !== plan.pathname) return;
    for (const key of ["spins", "mode", "pool", "target", "rarity", "keep", "pity", "slots", "available"]) {
      current.searchParams.delete(key);
    }
    plan.searchParams.forEach((value, key) => current.searchParams.set(key, value));
    if (current.href === window.location.href) return;
    onWrite?.(current.searchParams.toString());
    window.history.replaceState(window.history.state, "", current.pathname + current.search + current.hash);
  }, [href, enabled, onWrite]);
}

type CopyResult = { href: string; url: string; copied: boolean };

export function CopyPlanLink({ href, hint, disabled = false, children }: {
  href: string;
  hint: string;
  disabled?: boolean;
  children?: ReactNode;
}) {
  const [result, setResult] = useState<CopyResult | null>(null);
  const current = result?.href === href ? result : null;

  async function copy() {
    if (disabled) return;
    const url = new URL(href, window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setResult({ href, url, copied: true });
    } catch {
      setResult({ href, url, copied: false });
    }
  }

  return <div className="w-full min-w-0">
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      {children}
      <button type="button" disabled={disabled} onClick={copy} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5 disabled:opacity-50">
        Copy plan link
      </button>
    </div>
    <p className="mt-3 text-xs leading-5 text-muted">{hint}</p>
    <p role="status" className="mt-1 text-sm text-accent-teal">{current ? current.copied ? "Plan link copied." : "Couldn’t copy automatically. Copy the link below." : ""}</p>
    {current && !current.copied && <input aria-label="Plan link" readOnly value={current.url}
      onFocus={event => event.target.select()} className="mt-2 w-full min-w-0 rounded-xl border border-white/20 bg-background p-3 text-sm text-white" />}
  </div>;
}
