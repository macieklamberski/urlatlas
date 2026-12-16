import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'portfolio', main: 'https://www.behance.net/feeds/user?username={username}' },
  { key: 'projects', main: 'https://www.behance.net/feeds/projects' },
])

export const behance = defineFeedUrls('behance', feeds)
