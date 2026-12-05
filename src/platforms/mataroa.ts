import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { tenant: ['mataroa.blog'] }

const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/rss/' }])

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const mataroa = definePlatform({
  hosts,
  feeds: defineFeedUrls('mataroa', feeds, { hosts, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts }),
})
