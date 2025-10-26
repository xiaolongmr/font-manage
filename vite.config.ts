import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path';

//@ts-ignore
import { cepBuildJsx } from "./plugins/cepBuildJsx"
// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 5174,
  },
  base: './',
  plugins: [
    cepBuildJsx({
      root: __dirname,
      input: 'src/jsx/index.ts',
      output: 'dist/jsx/index.js',
    }),
    vue()
  ],
  resolve: {
    alias: {
      "@": path.resolve("./src"),
      '@plugins': path.resolve(__dirname, './plugins')
    }
  },
})
