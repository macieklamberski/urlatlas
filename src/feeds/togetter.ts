import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'news', main: 'https://togetter.com/rss/news' },
  { key: 'hot', main: 'https://togetter.com/rss/hot' },
  { key: 'recent', main: 'https://togetter.com/rss/recent' },
  // A curator's feed moved to posfie.com, and the togetter.com one redirects there with a 301.
  {
    key: 'curator',
    main: 'https://posfie.com/@{username}/rss',
    aliases: ['https://togetter.com/rss/id/{username}'],
  },
])

export const togetter = defineFeedUrls('togetter', feeds)
