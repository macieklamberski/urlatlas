import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A wiki on any host is known only by its session cookie, which a feed URL does not carry, so the
// feeds are built under the install root and never claimed.
const feeds = feedRows([
  { key: 'form-entries', main: '{scheme}://{host}{/base*}/?BazaR/rss&id={formId}' },
  { key: 'entries', main: '{scheme}://{host}{/base*}/?BazaR/rss' },
  { key: 'recent-changes', main: '{scheme}://{host}{/base*}/?DerniersChangementsRSS/xml' },
])

const pages = pageRows([])

export const yeswiki = {
  feeds: defineFeedUrls('yeswiki', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
