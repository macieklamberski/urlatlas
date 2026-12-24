import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// Listed serves the same feed at `/feed` and, by numeric author id, at `/authors/{id}/feed`. The
// author id names no username, so that spelling is a row of its own.
const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://listed.to/@{username}/feed.rss',
    aliases: ['{scheme}://listed.to/@{username}/feed'],
  },
  { key: 'blog', main: '{scheme}://listed.to/authors/{id}/feed' },
])

export const listed = defineFeedUrls('listed', feeds)
