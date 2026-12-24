import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://blog.canpan.info/{blog}/index2_0.xml', format: 'rss' },
  { key: 'posts', main: '{scheme}://blog.canpan.info/{blog}/index1_0.rdf', format: 'rdf' },
])

export const canpan = defineFeedUrls('canpan', feeds)
