import type { Platform } from '../types.js'
import { definePageUrls } from '../utils/pages.js'
import { pageRows } from '../utils/rows.js'
import { defineWordpressFeeds, wordpressPageOptions, wordpressSitePages } from './wordpress.js'

const hosts = { tenant: ['wpenginepowered.com', 'wpengine.com'] }

const pages = pageRows([...wordpressSitePages])

// A WP Engine site is a WordPress site on a WP Engine domain, so it serves WordPress's feeds and
// reads its pages as WordPress does.
export const wpengine = {
  hosts,
  feeds: defineWordpressFeeds(hosts),
  pages: definePageUrls(pages, { hosts, ...wordpressPageOptions }),
} satisfies Platform
