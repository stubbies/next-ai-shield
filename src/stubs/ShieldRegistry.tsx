import type React from 'react';
import type { ShieldRegistryProps } from '../types';

export function ShieldRegistry(_props: ShieldRegistryProps): React.ReactElement | null {
  throw new Error(
    '`ShieldRegistry` is server-only. Use it from a Server Component (e.g. `app/layout.tsx`).'
  );
}

