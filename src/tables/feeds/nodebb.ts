import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// NodeBB is self-hosted and known only by its headers, so nothing in a feed URL names it and the
// table only builds, under the install root the page config names.
const feeds = feedRows([
  { key: 'topic', main: '{scheme}://{host}{/base*}/topic/{topicId}.rss' },
  { key: 'category', main: '{scheme}://{host}{/base*}/category/{categoryId}.rss' },
  { key: 'recent', main: '{scheme}://{host}{/base*}/recent.rss' },
  { key: 'popular', main: '{scheme}://{host}{/base*}/popular.rss' },
])

export const nodebb = defineFeedUrls('nodebb', feeds)
