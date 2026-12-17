import { checks } from '../pages/ximalaya.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([{ key: 'album', main: '{scheme}://www.ximalaya.com/album/{albumId}.xml' }])

export const ximalaya = defineFeedUrls('ximalaya', feeds, { checks })
