import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['listed.to', 'www.listed.to'] }

// Listed serves the same feed at `/feed` and, by numeric author id, at `/authors/{id}/feed`. The
// author id names no username, so that spelling is a row of its own.
const feeds = feedRows([
  {
    key: 'blog',
    main: 'https://listed.to/@{username}/feed.rss',
    aliases: ['https://listed.to/@{username}/feed'],
  },
  { key: 'blog', main: 'https://listed.to/authors/{id}/feed' },
])

const pages = pageRows([{ key: 'blog', main: 'https://listed.to/@{username}{/tail*}' }])

export const listedFeeds = defineFeedUrls('listed', feeds)

export const listedPages = definePageUrls(pages)

export const listed = definePlatform({
  hosts,
  feeds: listedFeeds,
  pages: listedPages,
})
