import React from 'react';
import { headers } from 'next/headers';
import { ShieldProvider } from '../context/ShieldContext';
import { isAIBot } from '../lib/detect';
import type { ShieldRegistryProps } from '../types';

export async function ShieldRegistry({ children, bots, extendBots, allowBots }: ShieldRegistryProps) {
  const h = await headers();
  const ua = h.get('user-agent');
  const isBlocked = isAIBot(ua, { bots, extendBots, allowBots });

  return <ShieldProvider isBlocked={isBlocked}>{children}</ShieldProvider>;
}

