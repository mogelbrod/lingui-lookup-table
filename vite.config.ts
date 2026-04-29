import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { lingui } from '@lingui/vite-plugin';

export default defineConfig({
  server: {
    port: 3333,
  },
  preview: {
    port: 3333,
  },
  build: {
    minify: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/src-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          if (id.includes('locale') && id.endsWith('.po')) {
            const match = id.match(/locale\/(.*)\.po$/);
            if (match) return `locale-${match[1]}`;
          }
          if (!id.includes('/src/')) {
            return 'runtime';
          }
        },
      },
    },
  },
  plugins: [
    react({
      plugins: [['@lingui/swc-plugin', {}]],
    }),
    lingui(),
    // {
    //   name: 'minify-except-src',
    //   apply: 'build',
    //   enforce: 'post',
    //   renderChunk: {
    //     order: 'post',
    //     async handler(code, chunk) {
    //       if (chunk.name === 'src') {
    //         return null;
    //       }
    //       return await transformWithOxc(code, chunk.fileName, {
    //         // @ts-ignore
    //         minify: true,
    //       });
    //     },
    //   },
    // },
  ],
});
