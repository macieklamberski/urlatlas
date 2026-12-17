import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([{ key: 'podcast', main: 'https://feeds.transistor.fm/{slug}' }])

export const transistor = defineFeedUrls('transistor', feeds, { lenient: { trailingSlash: true } })
