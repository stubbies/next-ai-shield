import type React from 'react';
import type { ShieldProps } from '../types';

export async function ServerShield(_props: ShieldProps): Promise<React.ReactElement | null> {
  throw new Error('`ServerShield` is server-only. Use it from a Server Component.');
}

