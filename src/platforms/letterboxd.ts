import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['letterboxd.com', 'www.letterboxd.com'] }

const feeds = defineFeedUrls(
  'letterboxd',
  [
    { key: 'journal', main: 'https://letterboxd.com/journal/rss/' },
    {
      key: 'diary',
      main: 'https://letterboxd.com/{username}/rss/',
      aliases: ['https://embed.letterboxd.com/{username}/rss/'],
    },
  ],
  // A member name holds no dot, so a dotted segment such as robots.txt is a file of the site.
  { checks: { username: dotlessRegex } },
)

export const letterboxd = {
  hosts,
  feeds,
} satisfies Platform
