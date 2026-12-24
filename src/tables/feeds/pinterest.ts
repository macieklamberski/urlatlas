import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/pinterest.js'

const feeds = feedRows([
  // Before the board rows, so a pins feed never reads as a board named feed.
  {
    key: 'pins',
    main: '{scheme}://www.pinterest.com/{username}/feed.rss',
    aliases: ['{scheme}://{host}/{username}/feed.rss'],
  },
  {
    key: 'board',
    main: '{scheme}://www.pinterest.com/{username}/{board}.rss',
    aliases: ['{scheme}://{host}/{username}/{board}.rss'],
  },
])

export const pinterest = defineFeedUrls('pinterest', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
