import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/podhome.js'

const feeds = feedRows([{ key: 'podcast', main: '{scheme}://serve.podhome.fm/rss/{feedId}' }])

export const podhome = defineFeedUrls('podhome', feeds, { checks, lenient: { textCase: true } })
