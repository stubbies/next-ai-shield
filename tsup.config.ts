import { defineConfig } from 'tsup';

export default defineConfig([
  {
    // Compile per-module so `react-server` output doesn't pull in client-only modules.
    entry: ['src/**/*.ts', 'src/**/*.tsx'],
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
    clean: true,
    treeshake: true,
    splitting: false,
    bundle: false,
    esbuildOptions(options) {
      options.outbase = 'src';
      options.entryNames = '[dir]/[name]';
    },
    external: ['react', 'react-dom', 'next']
  },
  {
    // Ensure Next.js module directives are preserved in output.
    entry: ['src/context/ShieldContext.tsx', 'src/components/ClientShield.tsx'],
    format: ['esm', 'cjs'],
    dts: false,
    sourcemap: true,
    clean: false,
    treeshake: true,
    splitting: false,
    bundle: false,
    esbuildOptions(options) {
      options.outbase = 'src';
      options.entryNames = '[dir]/[name]';
      // Add a top-level directive to satisfy Next.js.
      options.banner = {
        js: '"use client";\n'
      };
    },
    external: ['react', 'react-dom', 'next']
  }
]);

