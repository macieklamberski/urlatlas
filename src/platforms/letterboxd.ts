import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['letterboxd.com', 'www.letterboxd.com'] }

// A member name holds no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

const feeds = feedRows([
  { key: 'journal', main: 'https://letterboxd.com/journal/rss/' },
  {
    key: 'diary',
    main: 'https://letterboxd.com/{username}/rss/',
    aliases: ['https://embed.letterboxd.com/{username}/rss/'],
  },
])

const pages = urlRows([
  { key: 'journal', main: 'https://letterboxd.com/journal{/tail*}' },
  { key: 'member', main: 'https://letterboxd.com/{username}{/tail*}' },
  // A films page reads as its member's page, and carries the member's avatar.
  { key: 'films', main: 'https://letterboxd.com/{username}/films/', isBuildOnly: true },
])

export const letterboxd = definePlatform({
  hosts,
  feeds: defineFeedUrls('letterboxd', feeds, { checks }),
  pages: definePageUrls(pages, { checks, lenient: { textCase: true } }),
})
