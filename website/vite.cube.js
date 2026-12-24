// يبني رحلة المكعب لملف واحد: npx vite build -c vite.cube.js  →  public/new/cube/cube.js
import { defineConfig } from 'vite';
export default defineConfig({ publicDir: false, build: { outDir: 'public/new/cube', emptyOutDir: false, target: 'es2022', lib: { entry: 'src/cube/cube.js', formats: ['es'], fileName: () => 'cube.js' } } });
