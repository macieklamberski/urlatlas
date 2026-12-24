import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A site runs on its own domain, under its base path, and is known only by its marker, so its
// feed is built here but not claimed.
const feeds = feedRows([{ key: 'site', main: '{scheme}://{host}{/base*}/rss.xml' }])

export const drupal = defineFeedUrls('drupal', feeds)
