import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A wiki on any host is known only by its session cookie, which a feed URL does not carry, so the
// feeds are built under the install root and never claimed.
const feeds = feedRows([
  { key: 'form-entries', main: '{scheme}://{host}{/base*}/?BazaR/rss&id={formId}' },
  { key: 'entries', main: '{scheme}://{host}{/base*}/?BazaR/rss' },
  { key: 'recent-changes', main: '{scheme}://{host}{/base*}/?DerniersChangementsRSS/xml' },
])

// The session cookie is scoped to the install root, which a page is read under.
const pages = pageRows([{ key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' }])

export const yeswikiFeeds = defineFeedUrls('yeswiki', feeds)

export const yeswikiPages = definePageUrls(pages)

export const yeswiki = definePlatform({
  feeds: yeswikiFeeds,
  pages: yeswikiPages,
})
