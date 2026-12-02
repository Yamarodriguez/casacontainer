import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://casacontainer.info',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
