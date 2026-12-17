import { checks, hosts } from '../pages/geoblog.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([{ key: 'trip', main: '{scheme}://{host}/podroz/rss/{tripId}.xml' }])

export const geoblog = defineFeedUrls('geoblog', feeds, { hosts, checks })
