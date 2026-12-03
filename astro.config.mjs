// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://centrebc-demo.pages.dev',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
