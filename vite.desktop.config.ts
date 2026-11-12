import { mergeConfig, defineConfig } from 'vite';
import baseConfig from './vite.config';

export default mergeConfig(
  baseConfig,
  defineConfig({
    base: './',
    server: { port: 5174, strictPort: true },
    build: {
      outDir: 'dist-game',
      emptyOutDir: true,
      rollupOptions: {
        input: 'desktop.html',
      },
    },
  }),
);
