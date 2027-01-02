import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The page of a blog names the user id only in its feed link.
const feeds = feedRows([
  { key: 'blog', main: '{scheme}://bluray-disc.de/rss.php?type=blog&uid={userId}' },
])

export const blurayDisc = defineFeedUrls('bluray-disc', feeds)
