import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// An instance is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'tag', main: '{scheme}://{host}{/base*}/feed/rss/tag/{tag}' },
  { key: 'place', main: '{scheme}://{host}{/base*}/feed/rss/place/{place}' },
  { key: 'collection', main: '{scheme}://{host}{/base*}/feed/rss/collection/{collection}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/feed/rss' },
])

export const gancio = defineFeedUrls('gancio', feeds, { lenient: { trailingSlash: true } })
