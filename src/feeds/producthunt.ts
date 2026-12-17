import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The feed narrows to one topic under `category`, which takes the slug of a /topics/ page.
const feeds = feedRows([
  { key: 'category', main: 'https://www.producthunt.com/feed?category={category}' },
  { key: 'products', main: 'https://www.producthunt.com/feed' },
])

export const producthunt = defineFeedUrls('producthunt', feeds, {
  lenient: { trailingSlash: true },
})
