import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// Stored feeds also name a show by its uuid, and the one segment placeholder claims both spellings.
const feeds = feedRows([
  { key: 'show', main: '{scheme}://rss.art19.com/{slug}' },
  // A listener's private feed, such as an ad-free one, under a token no page gives.
  { key: 'private', main: '{scheme}://rss.art19.com/alternate_feeds/user/{slug}/{token}' },
])

// A private feed can carry an `access_token`, and Art19 answers a show's feed the same with any
// parameter, so a main URL keeps none.
export const art19 = defineFeedUrls('art19', feeds, {
  isQueryKept: false,
  lenient: { trailingSlash: true },
})
