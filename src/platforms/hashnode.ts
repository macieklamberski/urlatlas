import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['hashnode.dev', 'hashnode.com'] }

const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/rss.xml' }])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const hashnodeFeeds = defineFeedUrls('hashnode', feeds, { hosts })

export const hashnodePages = definePageUrls(pages, { hosts })

export const hashnode = definePlatform({
  hosts,
  feeds: hashnodeFeeds,
  pages: hashnodePages,
})
