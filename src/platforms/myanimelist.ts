import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['myanimelist.net', 'www.myanimelist.net'] }

const feeds = feedRows([
  { key: 'news', main: 'https://myanimelist.net/rss/news.xml' },
  { key: 'featured', main: 'https://myanimelist.net/rss/featured.xml' },
  { key: 'anime', main: 'https://myanimelist.net/rss.php?type=rw&u={username}' },
  { key: 'manga', main: 'https://myanimelist.net/rss.php?type=rm&u={username}' },
  {
    key: 'recently-watched',
    main: 'https://myanimelist.net/rss.php?type=rwe&u={username}',
  },
  {
    key: 'recently-read',
    main: 'https://myanimelist.net/rss.php?type=rrm&u={username}',
  },
  { key: 'blog', main: 'https://myanimelist.net/rss.php?type=blog&u={username}' },
])

// The lists, the history and the tabs under a profile are pages of their user. Any other page
// reads as the news.
const pages = pageRows([
  { key: 'featured', main: 'https://myanimelist.net/featured/{*}' },
  { key: 'profile', main: 'https://myanimelist.net/profile/{username}' },
  {
    key: 'user',
    main: 'https://myanimelist.net/profile/{username}/{*}',
    aliases: [
      'https://myanimelist.net/animelist/{username}/{*}',
      'https://myanimelist.net/mangalist/{username}/{*}',
      'https://myanimelist.net/history/{username}/{*}',
    ],
  },
  { key: 'news', main: 'https://myanimelist.net/{*}' },
])

export const myanimelist = {
  hosts,
  feeds: defineFeedUrls('myanimelist', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
