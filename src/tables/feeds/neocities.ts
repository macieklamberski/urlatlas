import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([{ key: 'updates', main: '{scheme}://neocities.org/site/{username}.rss' }])

export const neocities = defineFeedUrls('neocities', feeds)
