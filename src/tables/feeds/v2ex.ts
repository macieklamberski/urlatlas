import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// Only a node has a JSON feed.
const feeds = feedRows([
  { key: 'node', main: '{scheme}://www.v2ex.com/feed/{node}.xml', format: 'atom' },
  { key: 'node', main: '{scheme}://www.v2ex.com/feed/{node}.json', format: 'json' },
  { key: 'member', main: '{scheme}://www.v2ex.com/feed/member/{username}.xml' },
  { key: 'tab', main: '{scheme}://www.v2ex.com/feed/tab/{tab}.xml' },
  { key: 'index', main: '{scheme}://www.v2ex.com/index.xml' },
])

export const v2ex = defineFeedUrls('v2ex', feeds)
