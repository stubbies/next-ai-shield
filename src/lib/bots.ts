export const AI_BOTS = [
  'GPTBot',
  'ChatGPT-User',
  'Google-Extended',
  'CCBot',
  'anthropic-ai',
  'Claude-Web',
  'Bytespider',
  'FacebookBot',
  'Omgilibot',
  'Diffbot'
] as const;

export type AIBotName = (typeof AI_BOTS)[number];

