import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['open.firstory.me', 'open.firstory.fm'], tenant: ['firstory.cc'] }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feed.firstory.me/rss/user/{cuid}',
    aliases: [
      // Served spellings, which redirect to the one above. Claimed, never built.
      'https://open.firstory.me/rss/user/{cuid}',
      'https://open.firstory.fm/rss/user/{cuid}',
    ],
  },
])

const pages = pageRows([{ key: 'show', main: '{scheme}://{host}{/tail*}' }])

export const firstoryFeeds = defineFeedUrls('firstory', feeds)

export const firstoryPages = definePageUrls(pages, { hosts })

export const firstory = definePlatform({
  hosts,
  feeds: firstoryFeeds,
  pages: firstoryPages,
})
