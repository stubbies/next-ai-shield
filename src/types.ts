import type React from 'react';
import type { AIBotDetectionOptions } from './lib/detect';

export type ShieldProps = {
  children: React.ReactNode;
  fallback: React.ReactNode;
} & AIBotDetectionOptions;

export type ShieldRegistryProps = {
  children: React.ReactNode;
} & AIBotDetectionOptions;

export type ShieldContextValue = {
  isBlocked: boolean;
};

export type ShieldProviderProps = {
  isBlocked: boolean;
  children: React.ReactNode;
};

