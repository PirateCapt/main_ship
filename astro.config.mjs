// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: https://piratecapt.github.io/main_ship/
// Kalau nanti pindah ke domain sendiri, ganti `site` dan hapus `base`.
export default defineConfig({
  site: 'https://piratecapt.github.io',
  base: '/main_ship',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'never' },
});
