import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/librivox.js'

const feeds = feedRows([
  // The site's new releases. It needs no value from the page, so `resolve` builds it on every
  // LibriVox page. It goes before the audiobook row, whose placeholder its path also fills.
  { key: 'latest', main: '{scheme}://librivox.org/rss/latest_releases' },
  { key: 'audiobook', main: '{scheme}://librivox.org/rss/{audiobookId}' },
])

export const librivox = defineFeedUrls('librivox', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
