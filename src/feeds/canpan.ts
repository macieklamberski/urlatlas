import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'posts', main: 'https://blog.canpan.info/{blog}/index2_0.xml', format: 'rss' },
  { key: 'posts', main: 'https://blog.canpan.info/{blog}/index1_0.rdf', format: 'rdf' },
])

export const canpan = defineFeedUrls('canpan', feeds)
