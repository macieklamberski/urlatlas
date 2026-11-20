import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['note.com', 'note.mu'] }

// note.mu, the old domain, redirects every feed to the same path on note.com.
const feeds = defineFeedUrls(
  'note',
  [
    { key: 'featured', main: 'https://note.com/rss', aliases: ['https://note.mu/rss'] },
    {
      key: 'hashtag',
      main: 'https://note.com/hashtag/{tag}/rss',
      aliases: ['https://note.mu/hashtag/{tag}/rss'],
    },
    {
      key: 'magazine',
      main: 'https://note.com/{username}/m/{magazine}/rss',
      aliases: ['https://note.mu/{username}/m/{magazine}/rss'],
    },
    {
      key: 'blog',
      main: 'https://note.com/{username}/rss',
      aliases: ['https://note.mu/{username}/rss'],
    },
  ],
  // A note name carries no dot, so a dotted segment such as robots.txt is a file of the site.
  { checks: { username: dotlessRegex } },
)

export const note = {
  hosts,
  feeds,
} satisfies Platform
