import React, { createContext, useContext, useMemo } from 'react';
import { enUS } from './en-US';

type Dict = typeof enUS;

type I18nContextValue = {
  locale: 'en-US';
  dict: Dict;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const value = useMemo<I18nContextValue>(() => ({ locale: 'en-US', dict: enUS }), []);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

function getPath(obj: any, path: string): unknown {
  return path.split('.').reduce((acc, k) => (acc && typeof acc === 'object' ? acc[k] : undefined), obj);
}

export function useT() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('I18nProvider is missing');

  return (key: string, vars?: Record<string, string | number>): string => {
    const raw = getPath(ctx.dict, key);
    let s = typeof raw === 'string' ? raw : key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        s = s.replaceAll(`{${k}}`, String(v));
      }
    }
    return s;
  };
}
