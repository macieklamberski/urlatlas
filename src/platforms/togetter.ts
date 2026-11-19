import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['togetter.com', 'www.togetter.com'] }

const feeds = defineFeedUrls('togetter', [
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

export const togetter = {
  hosts,
  feeds,
} satisfies Platform
