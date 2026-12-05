import { existsSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig, type Plugin, type ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite copies public/ into the build as is, including the git-ignored film plates (KAI's photography) and BEFORE
 * captures (live captures of kaicollections.com). A VITE_KAI_MEDIA=off build (env or .env file) must not host them.
 */
function filmMediaOff(): Plugin {
  let config: ResolvedConfig;
  return {
    name: 'kai-film-media-off',
    apply: 'build',
    configResolved(c) {
      config = c;
    },
    closeBundle() {
      if (config.env.VITE_KAI_MEDIA !== 'off') return;
      for (const d of ['plates', 'before']) {
        const dir = resolve(config.root, config.build.outDir, 'film', d);
        if (existsSync(dir)) for (const f of readdirSync(dir)) if (f !== '.gitkeep') rmSync(join(dir, f), { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), filmMediaOff()],
  build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 700 },
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
} as never);
