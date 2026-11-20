import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['note.com', 'note.mu'] }

// A note name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

// note.mu, the old domain, redirects every feed to the same path on note.com.
const feeds = [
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
] as const

const pages = [] as const

export const note = {
  hosts,
  feeds: defineFeedUrls('note', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
