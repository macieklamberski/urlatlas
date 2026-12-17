import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// Stored feeds also name a show by its uuid, and the one segment placeholder claims both spellings.
const feeds = feedRows([
  { key: 'show', main: '{scheme}://rss.art19.com/{slug}' },
  // A listener's private feed, such as an ad-free one, under a token no page gives.
  { key: 'private', main: '{scheme}://rss.art19.com/alternate_feeds/user/{slug}/{token}' },
])

export const art19 = defineFeedUrls('art19', feeds, { lenient: { trailingSlash: true } })
