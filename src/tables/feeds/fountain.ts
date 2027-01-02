import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([{ key: 'podcast', main: '{scheme}://feeds.fountain.fm/{podcastId}' }])

export const fountain = defineFeedUrls('fountain', feeds, { lenient: { trailingSlash: true } })
