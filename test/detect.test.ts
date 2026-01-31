import { describe, expect, it } from 'vitest';
import { AI_BOTS, isAIBot } from '../src';

describe('isAIBot', () => {
  it('returns false for null/empty user agent', () => {
    expect(isAIBot(null)).toBe(false);
    expect(isAIBot('')).toBe(false);
  });

  it('matches default bots (case-insensitive substring)', () => {
    expect(isAIBot('Mozilla/5.0 (compatible; GPTBot/1.0; +https://openai.com/gptbot)')).toBe(
      true
    );
    expect(isAIBot('mozilla/5.0 (compatible; gptbot/1.0)')).toBe(true);
    expect(isAIBot('Mozilla/5.0 (compatible; Claude-Web/1.0)')).toBe(true);
    expect(isAIBot('Mozilla/5.0')).toBe(false);
  });

  it('supports extendBots', () => {
    expect(isAIBot('MyCustomBot', { extendBots: ['MyCustomBot'] })).toBe(true);
    expect(isAIBot('MyCustomBot')).toBe(false);
  });

  it('supports bots override', () => {
    expect(isAIBot('GPTBot', { bots: [] })).toBe(false);
    expect(isAIBot('OnlyThisBot', { bots: ['OnlyThisBot'] })).toBe(true);
  });

  it('supports allowBots whitelist by name', () => {
    expect(isAIBot('Claude-Web', { allowBots: ['Claude-Web'] })).toBe(false);
    expect(isAIBot('Claude-Web', { allowBots: ['claude-web'] })).toBe(false);
    // If both allowed and disallowed bots match, we still block.
    expect(isAIBot('Claude-Web GPTBot', { allowBots: ['Claude-Web'] })).toBe(true);
  });

  it('AI_BOTS is exported and non-empty', () => {
    expect(Array.isArray(AI_BOTS)).toBe(true);
    expect(AI_BOTS.length).toBeGreaterThan(0);
  });
});

