import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A blog page is named by its user name, and its feed by the user id.
const feeds = feedRows([
  { key: 'blog', main: '{scheme}://bluray-disc.de/rss.php?type=blog&uid={userId}' },
])

export const blurayDisc = defineFeedUrls('bluray-disc', feeds)
