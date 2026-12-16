import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'node', main: 'https://www.v2ex.com/feed/{node}.xml' },
  { key: 'member', main: 'https://www.v2ex.com/feed/member/{username}.xml' },
  { key: 'tab', main: 'https://www.v2ex.com/feed/tab/{tab}.xml' },
  { key: 'index', main: 'https://www.v2ex.com/index.xml' },
])

export const v2ex = defineFeedUrls('v2ex', feeds)
