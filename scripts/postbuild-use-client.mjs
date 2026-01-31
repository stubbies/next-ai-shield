import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const directive = '"use client";\n';

const targets = [
  // Package entry (so Client Components can import from `next-ai-shield`)
  'dist/index.js',
  'dist/index.cjs',
  // Client modules (defensive; also supports deep imports in tooling)
  'dist/components/ClientShield.js',
  'dist/components/ClientShield.cjs',
  'dist/context/ShieldContext.js',
  'dist/context/ShieldContext.cjs'
];

async function ensureDirective(relPath) {
  const abs = path.join(ROOT, relPath);
  const content = await readFile(abs, 'utf8');
  if (content.startsWith(directive) || content.startsWith("'use client';\n")) return;
  await writeFile(abs, directive + content, 'utf8');
}

await Promise.all(targets.map(ensureDirective));

