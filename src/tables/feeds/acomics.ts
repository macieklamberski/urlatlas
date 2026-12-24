import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'issues', main: '{scheme}://acomics.ru/~{comic}/rss' },
  { key: 'subscriptions', main: '{scheme}://acomics.ru/-{username}/rss' },
])

export const acomics = defineFeedUrls('acomics', feeds)
