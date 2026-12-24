import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'news', main: '{scheme}://togetter.com/rss/news' },
  { key: 'hot', main: '{scheme}://togetter.com/rss/hot' },
  { key: 'recent', main: '{scheme}://togetter.com/rss/recent' },
  // A curator's feed moved to posfie.com, and the togetter.com one redirects there with a 301.
  {
    key: 'curator',
    main: '{scheme}://posfie.com/@{username}/rss',
    aliases: ['{scheme}://togetter.com/rss/id/{username}'],
  },
])

export const togetter = defineFeedUrls('togetter', feeds)
