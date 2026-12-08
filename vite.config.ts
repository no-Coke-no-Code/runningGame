import { fileURLToPath, URL } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // Three.js core is 560 kB minified but about 144 kB over gzip; keep a
    // separate engine chunk and set the warning threshold for that payload.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('/node_modules/')) return;

          // Keep the 3D chart extension separate from ECharts core. The dashboard
          // route is lazy-loaded, so neither chunk is needed on the landing page.
          if (id.includes('/node_modules/echarts-gl/')) return 'echarts-gl';
          if (id.includes('/node_modules/echarts/')) return 'echarts';
          if (id.includes('/node_modules/three/examples/')) return 'three-extras';
          if (id.includes('/node_modules/three/')) return 'three';
          // Element Plus and its icon package have initialization dependencies;
          // keep them together to avoid cross-chunk temporal-dead-zone errors.
          if (id.includes('/node_modules/@element-plus/icons-vue/'))
            return 'element-plus';
          if (id.includes('/node_modules/element-plus/')) return 'element-plus';
        },
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 每个组件的 <style lang="scss"> 都会自动注入 variables 和 mixins，无需手动 @use
        additionalData: `@use "@/styles/variables" as *; @use "@/styles/mixins" as *;`,
      },
    },
  },
});
