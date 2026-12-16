import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'posts', main: 'https://teletype.in/rss/{username}', format: 'rss' },
  { key: 'posts', main: 'https://teletype.in/atom/{username}', format: 'atom' },
])

export const teletype = defineFeedUrls('teletype', feeds)
