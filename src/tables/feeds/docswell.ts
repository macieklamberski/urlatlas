import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'user', main: '{scheme}://www.docswell.com/user/{user}/feed' },
  { key: 'latest', main: '{scheme}://www.docswell.com/feed/latest' },
])

export const docswell = defineFeedUrls('docswell', feeds, {
  lenient: { trailingSlash: true, valueCase: ['user'] },
})
