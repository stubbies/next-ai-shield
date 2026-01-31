import { AI_BOTS } from './bots';

export type AIBotDetectionOptions = {
  /**
   * Override the full bot list used for matching (case-insensitive substring match).
   * If provided, `extendBots` is ignored.
   */
  bots?: readonly string[];
  /**
   * Extend the default `AI_BOTS` list used for matching.
   * Ignored if `bots` is provided.
   */
  extendBots?: readonly string[];
  /**
   * Whitelist bot names (from the effective list) that should NOT be blocked.
   *
   * Example: `allowBots: ['Claude-Web']` means a UA matching only Claude-Web is NOT blocked.
   * If a UA matches both allowed and non-allowed bots, it is still blocked.
   */
  allowBots?: readonly string[];
};

export function isAIBot(userAgent: string | null, options?: AIBotDetectionOptions): boolean {
  if (!userAgent) return false;
  const ua = userAgent.toLowerCase();

  const effectiveBots = options?.bots ?? [...AI_BOTS, ...(options?.extendBots ?? [])];
  if (effectiveBots.length === 0) return false;

  const matchedBots = effectiveBots.filter((b) => ua.includes(b.toLowerCase()));
  if (matchedBots.length === 0) return false;

  const allow = new Set((options?.allowBots ?? []).map((b) => b.toLowerCase()));
  const hasDisallowedMatch = matchedBots.some((b) => !allow.has(b.toLowerCase()));
  return hasDisallowedMatch;
}

