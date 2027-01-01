import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A magazine runs on its own domain and is known only by its generator tag, so its feeds are built
// here but not claimed. Only the page of an article holds the id its comments feed needs.
const feeds = feedRows([
  { key: 'site', main: '{scheme}://{host}/api/rss/content.rss' },
  // The articles and the events of a magazine.
  { key: 'all', main: '{scheme}://{host}/api/rss/all.rss' },
  { key: 'comments', main: '{scheme}://{host}/api/content/{contentId}/comments.rss' },
  { key: 'topic', main: '{scheme}://{host}/topics/{topic}/index.rss' },
  { key: 'profile', main: '{scheme}://{host}/profiles/{profile}/index.rss' },
  { key: 'section', main: '{scheme}://{host}{/section*}/index.rss' },
])

export const metroPublisher = defineFeedUrls('metro-publisher', feeds)
