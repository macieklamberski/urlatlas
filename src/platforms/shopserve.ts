import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A shop is known only by its marker, so its feed is built here but not claimed.
const feeds = feedRows([{ key: 'news', main: '{scheme}://{host}{/base*}/hpgen/HPB/rss.xml' }])

// Every desktop page links its news entries, categories and theme images under /hpgen/HPB/, on a
// shop's own domain too, so such a link gives the root the feed is built under.
const pages = pageRows([{ key: 'asset', main: '{scheme}://{host}{/base*}/hpgen/HPB{/tail*}' }])

export const shopserveFeeds = defineFeedUrls('shopserve', feeds)

export const shopservePages = definePageUrls(pages)

export const shopserve = definePlatform({
  feeds: shopserveFeeds,
  pages: shopservePages,
})
