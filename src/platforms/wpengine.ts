import type { Platform } from '../types.js'
import { definePageUrls } from '../utils/pages.js'
import { pageRows } from '../utils/rows.js'
import { defineWordpressFeeds } from './wordpress.js'

const hosts = { tenants: ['wpenginepowered.com', 'wpengine.com'] }

const pages = pageRows([{ key: 'site', main: '{scheme}://{host}{/tail*}' }])

// A WP Engine site is a WordPress site on a WP Engine domain, so it serves WordPress's feeds.
export const wpengine = {
  hosts,
  feeds: defineWordpressFeeds(hosts),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
