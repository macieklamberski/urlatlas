import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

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
  { key: 'featured', main: 'https://myanimelist.net/featured{/tail*}' },
  { key: 'profile', main: 'https://myanimelist.net/profile/{username}' },
  {
    key: 'user',
    main: 'https://myanimelist.net/profile/{username}{/tail*}',
    aliases: [
      'https://myanimelist.net/animelist/{username}{/tail*}',
      'https://myanimelist.net/mangalist/{username}{/tail*}',
      'https://myanimelist.net/history/{username}{/tail*}',
    ],
  },
  { key: 'news', main: 'https://myanimelist.net{/tail*}' },
])

// A user without an avatar gets no image under this path.
// A profile without an uploaded image shows a question mark, at 23 and 50 pixels.
const favicons = faviconRows([
  { key: 'icon', main: 'https://cdn.myanimelist.net/s/common/userimages/{image}{?s}' },
  { key: 'placeholder', main: 'https://cdn.myanimelist.net/images/questionmark_{size}.gif' },
])

export const myanimelist = definePlatform({
  hosts,
  feeds: defineFeedUrls('myanimelist', feeds),
  pages: definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } }),
  favicons: defineFaviconUrls('myanimelist', favicons),
})
