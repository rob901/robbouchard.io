import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://robbouchard.io',
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'github-light' } },
});
