import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['nebula.tv', 'www.nebula.tv'] }

// Originals is also a category, so its row comes before the category row that would read it.
const feeds = feedRows([
  { key: 'videos', main: 'https://rss.nebula.app/video/channels/{slug}.rss' },
  { key: 'videos-plus', main: 'https://rss.nebula.app/video/channels/{slug}.rss?plus=true' },
  { key: 'originals', main: 'https://rss.nebula.app/video/categories/originals.rss' },
  { key: 'category', main: 'https://rss.nebula.app/video/categories/{category}.rss' },
  {
    key: 'category-plus',
    main: 'https://rss.nebula.app/video/categories/{category}.rss?plus=true',
  },
  { key: 'videos-all', main: 'https://rss.nebula.app/video.rss' },
  { key: 'videos-all-plus', main: 'https://rss.nebula.app/video.rss?plus=true' },
  { key: 'channels', main: 'https://rss.nebula.app/video/channels.rss' },
])

// The root and /videos redirect to /explore, the videos of every channel, which a `category` query
// narrows. Any other first segment names a channel.
const pages = pageRows([
  {
    key: 'explore',
    main: 'https://nebula.tv/explore{/tail*}?category={category}',
    aliases: [
      'https://nebula.tv/videos{/tail*}?category={category}',
      'https://nebula.tv?category={category}',
    ],
  },
  {
    key: 'explore',
    main: 'https://nebula.tv/explore{/tail*}',
    aliases: ['https://nebula.tv/videos{/tail*}', 'https://nebula.tv'],
  },
  { key: 'channel', main: 'https://nebula.tv/{slug}{/tail*}' },
])

const favicons = faviconRows([
  {
    key: 'api',
    main: 'https://content.api.nebula.app/content/{slug}/',
    isBuildOnly: true,
    pointers: ['/images/avatar/src'],
  },
])

export const nebulaFeeds = defineFeedUrls('nebula', feeds)

export const nebulaPages = definePageUrls(pages)

export const nebulaFavicons = defineFaviconUrls('nebula', favicons)

export const nebula = definePlatform({
  hosts,
  feeds: nebulaFeeds,
  pages: nebulaPages,
  favicons: nebulaFavicons,
})
