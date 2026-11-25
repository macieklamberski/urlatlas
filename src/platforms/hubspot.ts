import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// HubSpot's site hosts: hs-sites.com, a region suffix such as hs-sites-eu1.com, and hs-sitesqa.com.
const hosts = { tenant: [/^hs-sites(?:-[a-z]{2}\d|qa)?\.com$/] }

// A blog on a custom domain is known only by its marker, so its feeds are built under the blog root
// the page links, and claimed only for a blog at the root of HubSpot's own hosts. A podcast's feed
// is only claimed.
const feeds = feedRows([
  { key: 'author', main: '{scheme}://{host}{/base*}/author/{name}/rss.xml' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{name}/rss.xml' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/topic/{topic}/rss.xml' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/rss.xml' },
  { key: 'podcast', main: '{scheme}://{host}{/base*}/podcasts/{id}/rss.xml' },
])

const pages = pageRows([])

export const hubspot = {
  hosts,
  feeds: defineFeedUrls('hubspot', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
