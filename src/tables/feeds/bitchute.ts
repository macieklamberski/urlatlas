import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A channel page links no feed. The www feed redirects to api.bitchute.com, the spelling feeds are
// stored at, so the table reads both and builds the api one. old.bitchute.com serves the same
// items, but links each one on old.bitchute.com.
const feeds = feedRows([
  {
    key: 'channel',
    main: '{scheme}://api.bitchute.com/feeds/rss/channel/{channel}/',
    aliases: ['{scheme}://www.bitchute.com/feeds/rss/channel/{channel}/'],
  },
  { key: 'channel', main: '{scheme}://old.bitchute.com/feeds/rss/channel/{channel}/' },
])

export const bitchute = defineFeedUrls('bitchute', feeds, { lenient: { trailingSlash: true } })
