import { checks } from '../pages/pinboard.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A feed answers the same with or without its trailing slash.
const feeds = feedRows([
  { key: 'bookmarks', main: '{scheme}://feeds.pinboard.in/rss/u:{username}/' },
  // A private feed, whose token only its owner knows, so it is claimed and never built.
  {
    key: 'private-bookmarks',
    main: '{scheme}://feeds.pinboard.in/rss/secret:{token}/u:{username}/',
  },
  { key: 'recent', main: '{scheme}://feeds.pinboard.in/rss/recent/' },
  { key: 'popular', main: '{scheme}://feeds.pinboard.in/rss/popular/' },
  // Bookmarks saved from one source, as `from:twitter`, with or without tags. The row with tags
  // comes first, so a page with tags builds it.
  { key: 'source', main: '{scheme}://feeds.pinboard.in/rss/u:{username}{/tags*}/from:{source}/' },
  { key: 'source', main: '{scheme}://feeds.pinboard.in/rss/u:{username}/from:{source}/' },
  // These rows go after the source rows their paths overlap.
  { key: 'user-tag', main: '{scheme}://feeds.pinboard.in/rss/u:{username}{/tags*}/' },
  // The network and starred feeds exist only as private feeds.
  {
    key: 'network',
    main: '{scheme}://feeds.pinboard.in/rss/secret:{token}/u:{username}/network/',
  },
  {
    key: 'starred',
    main: '{scheme}://feeds.pinboard.in/rss/secret:{token}/u:{username}/starred/',
  },
  {
    key: 'private-tag',
    main: '{scheme}://feeds.pinboard.in/rss/secret:{token}/u:{username}{/tags*}/',
  },
  { key: 'tag', main: '{scheme}://feeds.pinboard.in/rss{/tags*}/' },
])

export const pinboard = defineFeedUrls('pinboard', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
