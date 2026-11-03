import { defineConfig } from 'astro/config';

export default defineConfig({
  // Also the hub address shown on the site: what people add in Tipeline.
  site: 'https://hub.tipeline.com',
  // browse.html, so Cloudflare serves /browse without redirecting to /browse/.
  build: { format: 'file' },
  devToolbar: { enabled: false },
});
