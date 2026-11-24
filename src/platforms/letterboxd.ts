import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['letterboxd.com', 'www.letterboxd.com'] }

// A member name holds no dot, so a dotted segment such as robots.txt is a file of the site.
const feedChecks = { username: dotlessRegex }
const pageChecks = feedChecks

const feeds = feedRows([
  { key: 'journal', main: 'https://letterboxd.com/journal/rss/' },
  {
    key: 'diary',
    main: 'https://letterboxd.com/{username}/rss/',
    aliases: ['https://embed.letterboxd.com/{username}/rss/'],
  },
])

const pages = pageRows([
  { key: 'journal', main: 'https://letterboxd.com/journal{/tail*}' },
  { key: 'member', main: 'https://letterboxd.com/{username}{/tail*}' },
])

export const letterboxd = {
  hosts,
  feeds: defineFeedUrls('letterboxd', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
