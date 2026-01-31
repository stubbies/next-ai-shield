export { isAIBot } from './lib/detect';
export { AI_BOTS } from './lib/bots';

export type { AIBotName } from './lib/bots';
export type {
  ShieldContextValue,
  ShieldProps,
  ShieldProviderProps,
  ShieldRegistryProps
} from './types';

export { ShieldRegistry } from './components/ShieldRegistry';
import { ServerShield } from './components/ServerShield';
export { ServerShield };

import type React from 'react';
import type { ShieldProps } from './types';

// Unified component (server build).
export const Shield: (props: ShieldProps) => React.ReactElement | null | Promise<React.ReactElement | null> =
  ServerShield;

