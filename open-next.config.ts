import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

/**
 * Prerendered pages are served
 * straight from Workers static assets; no R2 bucket or KV namespace is needed. If a page ever adds
 * `revalidate`, switch to the R2 incremental cache: https://opennext.js.org/cloudflare/caching
 */
export default {
  ...defineCloudflareConfig({
    incrementalCache: staticAssetsIncrementalCache,
    enableCacheInterception: true,
  }),
  // `npm run build` runs the OpenNext build (so Cloudflare Workers Builds, which runs `npm run build`
  // then `npx wrangler deploy`, finds the compiled bundle). OpenNext in turn runs this plain Next.js build.
  buildCommand: 'npm run build:next',
};
