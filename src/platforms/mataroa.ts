import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['mataroa.blog'] }

const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/rss/' }])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const mataroaFeeds = defineFeedUrls('mataroa', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const mataroaPages = definePageUrls(pages, { hosts })

export const mataroa = definePlatform({
  hosts,
  feeds: mataroaFeeds,
  pages: mataroaPages,
})
