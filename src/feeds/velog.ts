import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// v3.velog.io serves the same feed with and without the `@`, and its self link writes the `@`. The
// feeds moved there from v2.velog.io and api.velog.io, which no longer answer.
const feeds = feedRows([
  {
    key: 'trending',
    main: '{scheme}://v3.velog.io/rss',
    aliases: ['{scheme}://v2.velog.io/rss', '{scheme}://api.velog.io/rss'],
  },
  {
    key: 'posts',
    main: '{scheme}://v3.velog.io/rss/@{username}',
    aliases: [
      '{scheme}://v3.velog.io/rss/{username}',
      '{scheme}://v2.velog.io/rss/@{username}',
      '{scheme}://v2.velog.io/rss/{username}',
      '{scheme}://api.velog.io/rss/@{username}',
      '{scheme}://api.velog.io/rss/{username}',
    ],
  },
])

export const velog = defineFeedUrls('velog', feeds)
