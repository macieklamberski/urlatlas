import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// v2.velog.io serves the same feed at `/rss/@{username}`, which the `{username}` row reads too.
// api.velog.io serves the same bytes as v2.velog.io, so its rows only claim.
const feeds = feedRows([
  { key: 'trending', main: 'https://v2.velog.io/rss', aliases: ['https://api.velog.io/rss'] },
  {
    key: 'posts',
    main: 'https://v2.velog.io/rss/{username}',
    aliases: ['https://api.velog.io/rss/{username}'],
  },
])

export const velog = defineFeedUrls('velog', feeds)
