import type { Platform } from '../types.js'
import { defineUrls } from '../utils/tables.js'
import { defineWordpressFeeds } from './wordpress.js'

const hosts = { tenants: ['wpenginepowered.com', 'wpengine.com'] }

const pages = [] as const

// A WP Engine site is a WordPress site on a WP Engine domain, so it serves WordPress's feeds.
export const wpengine = {
  hosts,
  feeds: defineWordpressFeeds(hosts),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
