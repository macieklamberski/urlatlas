import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['myanimelist.net', 'www.myanimelist.net'] }

const feeds = defineFeedUrls('myanimelist', [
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

export const myanimelist = {
  hosts,
  feeds,
} satisfies Platform
