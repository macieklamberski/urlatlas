import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['letterboxd.com', 'www.letterboxd.com'] }

const feeds = defineFeedUrls('letterboxd', [
  { key: 'journal', main: 'https://letterboxd.com/journal/rss/' },
  {
    key: 'diary',
    main: 'https://letterboxd.com/{username}/rss/',
    aliases: ['https://embed.letterboxd.com/{username}/rss/'],
  },
])

export const letterboxd = {
  hosts,
  feeds,
} satisfies Platform
