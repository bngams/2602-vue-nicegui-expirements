import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'TresCloudPointsDeps',
      fileName: 'index',
      formats: ['es']
    },
    outDir: 'dist',
    minify: 'terser',
    terserOptions: {
      mangle: true,
      compress: true
    }
  }
});
