'use client';

import React, { createContext, useContext } from 'react';
import type { ShieldContextValue, ShieldProviderProps } from '../types';

export const ShieldContext = createContext<ShieldContextValue | null>(null);

export function ShieldProvider({ isBlocked, children }: ShieldProviderProps) {
  return (
    <ShieldContext.Provider value={{ isBlocked }}>{children}</ShieldContext.Provider>
  );
}

export function useShield(): ShieldContextValue {
  const ctx = useContext(ShieldContext);
  if (!ctx) {
    throw new Error('useShield must be used within <ShieldProvider>.');
  }
  return ctx;
}

