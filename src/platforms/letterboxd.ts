import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['letterboxd.com', 'www.letterboxd.com'] }

// A member name holds no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

const feeds = [
  { key: 'journal', main: 'https://letterboxd.com/journal/rss/' },
  {
    key: 'diary',
    main: 'https://letterboxd.com/{username}/rss/',
    aliases: ['https://embed.letterboxd.com/{username}/rss/'],
  },
] as const

const pages = [
  { key: 'journal', main: 'https://letterboxd.com/journal/{*}' },
  { key: 'member', main: 'https://letterboxd.com/{username}/{*}' },
] as const

export const letterboxd = {
  hosts,
  feeds: defineFeedUrls('letterboxd', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
