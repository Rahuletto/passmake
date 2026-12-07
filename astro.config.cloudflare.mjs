// Additive Cloudflare Workers config. The original astro.config.mjs is untouched;
// this file is selected with `astro build --config astro.config.cloudflare.mjs`.
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import baseConfig from './astro.config.mjs';

export default defineConfig({
  ...baseConfig,
  adapter: cloudflare({ imageService: 'passthrough' }),
  // Static sites need no session store; prevents an auto-provisioned KV binding.
  session: false,
});
