import type { Platform } from '../types.js'
import { defineWordpressFeeds } from './wordpress.js'

const hosts = { tenants: ['wpenginepowered.com', 'wpengine.com'] }

// A WP Engine site is a WordPress site on a WP Engine domain, so it serves WordPress's feeds.
export const wpengine = {
  hosts,
  feeds: defineWordpressFeeds(hosts),
} satisfies Platform
