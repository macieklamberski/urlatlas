import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['canalblog.com'] }

const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss' }])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const canalblogFeeds = defineFeedUrls('canalblog', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const canalblogPages = definePageUrls(pages, { hosts })

export const canalblog = definePlatform({
  hosts,
  feeds: canalblogFeeds,
  pages: canalblogPages,
})
