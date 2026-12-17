import { checks } from '../pages/redcircle.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([{ key: 'show', main: '{scheme}://feeds.redcircle.com/{showUuid}' }])

export const redcircle = defineFeedUrls('redcircle', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
