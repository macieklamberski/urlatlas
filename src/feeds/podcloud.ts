import { hosts } from '../pages/podcloud.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://{host}/rss', aliases: ['{scheme}://{host}/feed'] },
])

export const podcloud = defineFeedUrls('podcloud', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
