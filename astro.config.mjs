import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  output: 'static',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  build: {
    assets: '_assets'
  },
  redirects: {
    '/istio-101': 'https://youtu.be/8OjOGJKM98o',
    '/istio-open-census': 'https://www.youtube.com/watch?v=jOtFyB5jjho&t=7448',
    '/k8s-istio': 'https://www.youtube.com/watch?v=gauOI0O9fRM'
  }
});

