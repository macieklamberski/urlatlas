import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { tenant: ['hashnode.dev', 'hashnode.com'] }

const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/rss.xml' }])

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const hashnode = definePlatform({
  hosts,
  feeds: defineFeedUrls('hashnode', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
})
