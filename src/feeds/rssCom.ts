import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([{ key: 'podcast', main: 'https://media.rss.com/{show}/feed.xml' }])

export const rssCom = defineFeedUrls('rss-com', feeds)
