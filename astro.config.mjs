import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Also the hub address shown on the site: what people add in Tipeline.
  // The sitemap uses it for its absolute URLs.
  site: 'https://hub.tipeline.com',
  // browse.html, so Cloudflare serves /browse without redirecting to /browse/.
  build: { format: 'file' },
  devToolbar: { enabled: false },
  // sitemap-index.xml + sitemap-0.xml, for Google Search Console.
  integrations: [sitemap()],
});
