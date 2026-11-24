import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A site is known only by its marker, so its feed is built here but not claimed.
const feeds = feedRows([
  { key: 'page', main: '{scheme}://{host}/rss/{pageId}/{slug}.html', format: 'rss' },
])

// A page sits at the site's root under a numeric id.
const pages = pageRows([
  { key: 'page', main: '{scheme}://{host}/{pageId}/{slug}.html', checks: { pageId: digitsRegex } },
])

export const skycms = {
  feeds: defineFeedUrls('skycms', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
