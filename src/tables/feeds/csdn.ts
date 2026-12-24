import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// blog.csdn.net serves the feed of rss.csdn.net under the same path, and redirects `rss/list`
// to it.
const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://rss.csdn.net/{username}/rss/map',
    aliases: [
      '{scheme}://blog.csdn.net/{username}/rss/map',
      '{scheme}://blog.csdn.net/{username}/rss/list',
    ],
  },
])

export const csdn = defineFeedUrls('csdn', feeds, { lenient: { trailingSlash: true } })
