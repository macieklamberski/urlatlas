import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A site of any domain is known only by its marker, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}{/base*}/feed.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/feed.json', format: 'json' },
])

export const publii = defineFeedUrls('publii', feeds, { lenient: { trailingSlash: true } })
