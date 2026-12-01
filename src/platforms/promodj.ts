import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['promodj.com', 'www.promodj.com'] }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://promodj.com/{username}/podcast.xml',
    aliases: ['https://promodj.com/{username}/podcast_alt.xml'],
  },
  { key: 'content', main: 'https://promodj.com/{username}/rss.xml' },
  { key: 'blog', main: 'https://promodj.com/{username}/blog.xml' },
  { key: 'favorites', main: 'https://promodj.com/{username}/bookmarks.xml' },
  { key: 'events', main: 'https://promodj.com/{username}/avisha.xml' },
])

const pages = pageRows([{ key: 'profile', main: 'https://promodj.com/{username}{/tail*}' }])

export const promodjFeeds = defineFeedUrls('promodj', feeds)

export const promodjPages = definePageUrls(pages)

export const promodj = definePlatform({
  hosts,
  feeds: promodjFeeds,
  pages: promodjPages,
})
