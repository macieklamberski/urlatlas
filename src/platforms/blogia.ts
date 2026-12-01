import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['blogia.com'] }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed.xml' },
  { key: 'comments', main: '{scheme}://{host}/comentarios.xml' },
])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' }])

export const blogiaFeeds = defineFeedUrls('blogia', feeds, { hosts })

export const blogiaPages = definePageUrls(pages, { hosts })

export const blogia = definePlatform({
  hosts,
  feeds: blogiaFeeds,
  pages: blogiaPages,
})
