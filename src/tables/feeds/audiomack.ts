import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/audiomack.js'

// An artist with no podcast gets a 404.
const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://audiomack.com/rss/{artist}/podcast.rss' },
])

export const audiomack = defineFeedUrls('audiomack', feeds, {
  hosts,
  lenient: { valueCase: ['artist'], trailingSlash: true },
})
