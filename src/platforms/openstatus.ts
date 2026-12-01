import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// stpg.dev is OpenStatus's short domain, and serves every status page under the same slug.
const hosts = { tenant: ['openstatus.dev', 'stpg.dev'] }

// A status page is known by its markup, so its feeds are built on any origin, and claimed only on
// a tenant of OpenStatus's own domains, since a custom domain does not name the platform.
const feeds = feedRows([
  { key: 'updates', main: '{scheme}://{host}/feed/rss', format: 'rss' },
  { key: 'updates', main: '{scheme}://{host}/feed/atom', format: 'atom' },
])

// A status page links its summary endpoint at the root of its own origin, and takes its preview
// image from the hosted service, named by the page's slug.
const pages = pageRows([
  { key: 'summary', main: '{scheme}://{host}/api/status/summary.json' },
  { key: 'preview', main: 'https://www.openstatus.dev/api/og/page?slug={slug}' },
])

export const openstatusFeeds = defineFeedUrls('openstatus', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const openstatusPages = definePageUrls(pages, { hosts })

export const openstatus = definePlatform({
  hosts,
  feeds: openstatusFeeds,
  pages: openstatusPages,
})
