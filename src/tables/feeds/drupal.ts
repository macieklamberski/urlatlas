import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A site runs on its own domain, under its base path, and is known only by its marker, so its
// feeds are built here but not claimed.
const feeds = feedRows([
  // Drupal 6 and the Views module serve the feed of a topic behind a depth, as `/0/feed`. The depth
  // `all` adds the posts of every topic below it.
  { key: 'topic', main: '{scheme}://{host}{/base*}/taxonomy/term/{termId}/{depth}/feed' },
  { key: 'topic', main: '{scheme}://{host}{/base*}/taxonomy/term/{termId}/feed' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/blog/{userId}/feed' },
  { key: 'site', main: '{scheme}://{host}{/base*}/rss.xml' },
])

export const drupal = defineFeedUrls('drupal', feeds)
