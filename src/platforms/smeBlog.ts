import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['blog.sme.sk'] }

const feeds = feedRows([
  { key: 'site', main: 'https://blog.sme.sk/rss' },
  { key: 'posts', main: 'https://blog.sme.sk/{username}/rss' },
])

const pages = pageRows([
  { key: 'home', main: 'https://blog.sme.sk' },
  { key: 'blog', main: 'https://blog.sme.sk/{username}{/tail*}' },
])

export const smeBlogFeeds = defineFeedUrls('sme-blog', feeds)

export const smeBlogPages = definePageUrls(pages)

export const smeBlog = definePlatform({
  hosts,
  feeds: smeBlogFeeds,
  pages: smeBlogPages,
})
