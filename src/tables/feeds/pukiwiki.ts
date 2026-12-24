import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A wiki of any domain is known only by its marker, so its feed is built here but not claimed. A
// wiki served from its directory names no script in its URLs.
const feeds = feedRows([
  { key: 'recent-changes', main: '{scheme}://{host}{/base*}/{script}?cmd=rss' },
  { key: 'recent-changes', main: '{scheme}://{host}{/base*}/?cmd=rss' },
])

export const pukiwiki = defineFeedUrls('pukiwiki', feeds)
