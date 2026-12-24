import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/pinboard.js'

// A feed answers the same with or without its trailing slash.
const feeds = feedRows([
  { key: 'bookmarks', main: '{scheme}://feeds.pinboard.in/rss/u:{username}/' },
  { key: 'recent', main: '{scheme}://feeds.pinboard.in/rss/recent/' },
  { key: 'popular', main: '{scheme}://feeds.pinboard.in/rss/popular/' },
  // Bookmarks saved from one source, as `from:twitter`, with or without tags. The row with tags
  // comes first, so a page with tags builds it.
  { key: 'source', main: '{scheme}://feeds.pinboard.in/rss/u:{username}{/tags*}/from:{source}/' },
  { key: 'source', main: '{scheme}://feeds.pinboard.in/rss/u:{username}/from:{source}/' },
  // These rows go after the source rows their paths overlap.
  { key: 'user-tag', main: '{scheme}://feeds.pinboard.in/rss/u:{username}{/tags*}/' },
  { key: 'tag', main: '{scheme}://feeds.pinboard.in/rss{/tags*}/' },
])

export const pinboard = defineFeedUrls('pinboard', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
