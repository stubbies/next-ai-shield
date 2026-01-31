'use client';

import React from 'react';
import { useShield } from '../context/ShieldContext';
import type { ShieldProps } from '../types';

export function ClientShield({ children, fallback }: ShieldProps) {
  const { isBlocked } = useShield();
  return <>{isBlocked ? fallback : children}</>;
}

