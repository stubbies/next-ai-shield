import React from 'react';
import { headers } from 'next/headers';
import { isAIBot } from '../lib/detect';
import type { ShieldProps } from '../types';

export async function ServerShield({
  children,
  fallback,
  bots,
  extendBots,
  allowBots
}: ShieldProps) {
  const h = await headers();
  const ua = h.get('user-agent');
  return <>{isAIBot(ua, { bots, extendBots, allowBots }) ? fallback : children}</>;
}

