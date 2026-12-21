import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The feed narrows to one topic under `category`, which takes the slug of a /topics/ page.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'category', main: '{scheme}://www.producthunt.com/feed?category={category}' },
  { key: 'products', main: '{scheme}://www.producthunt.com/feed' },
])

export const producthunt = defineFeedUrls('producthunt', feeds, {
  lenient: { trailingSlash: true },
})
