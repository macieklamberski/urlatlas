import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/megaphone.js'

const feeds = feedRows([{ key: 'podcast', main: '{scheme}://feeds.megaphone.fm/{showId}' }])

export const megaphone = defineFeedUrls('megaphone', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
