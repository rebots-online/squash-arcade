import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('.', import.meta.url));
const repoRoot = fileURLToPath(new URL('../..', import.meta.url));
export default defineConfig({
  root,
  base: './',
  resolve: { alias: { three: fileURLToPath(new URL('./node_modules/three/build/three.module.js', import.meta.url)) }, dedupe: ['three'] },
  server: { fs: { allow: [repoRoot, root] } },
  build: { target: 'es2022', sourcemap: false }
});
