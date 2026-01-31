export { isAIBot } from './lib/detect';
export { AI_BOTS } from './lib/bots';

export type { AIBotName } from './lib/bots';
export type {
  ShieldContextValue,
  ShieldProps,
  ShieldProviderProps,
  ShieldRegistryProps
} from './types';

export { ShieldContext, ShieldProvider, useShield } from './context/ShieldContext';
import { ClientShield } from './components/ClientShield';
export { ClientShield };

import type React from 'react';
import type { ShieldProps } from './types';

// Unified component (client build). Typed broadly so it can be used as `Shield`
// across Server/Client environments.
export const Shield: (props: ShieldProps) => React.ReactElement | null | Promise<React.ReactElement | null> =
  ClientShield;

// Server-only exports are stubbed in the client build; in Next.js Server Components,
// the `react-server` export condition maps these to real implementations.
export { ShieldRegistry } from './stubs/ShieldRegistry';
export { ServerShield } from './stubs/ServerShield';

