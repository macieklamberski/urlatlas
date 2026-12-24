import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/jellypod.js'

const feeds = feedRows([{ key: 'podcast', main: '{scheme}://{host}/rss' }])

export const jellypod = defineFeedUrls('jellypod', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
