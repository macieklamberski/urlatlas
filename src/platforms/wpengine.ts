import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { pageRows } from '../utils/rows.js'
import { defineWordpressFeeds, wordpressPageOptions, wordpressSitePages } from './wordpress.js'

const hosts = { tenant: ['wpenginepowered.com', 'wpengine.com'] }

const pages = pageRows([...wordpressSitePages])

// A WP Engine site is a WordPress site on a WP Engine domain, so it serves WordPress's feeds and
// reads its pages as WordPress does.
export const wpengine = definePlatform({
  hosts,
  feeds: defineWordpressFeeds(hosts),
  pages: definePageUrls(pages, { hosts, ...wordpressPageOptions }),
})
