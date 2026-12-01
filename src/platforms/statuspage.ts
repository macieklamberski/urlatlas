import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['statuspage.io'] }

// A status page on its own domain is known only by its markers, so its feeds are built here but
// not claimed.
const feeds = feedRows([
  { key: 'history', main: '{scheme}://{host}/history.rss', format: 'rss' },
  { key: 'history', main: '{scheme}://{host}/history.atom', format: 'atom' },
])

const pages = pageRows([])

export const statuspageFeeds = defineFeedUrls('statuspage', feeds, { hosts })

export const statuspagePages = definePageUrls(pages, { hosts })

export const statuspage = definePlatform({
  hosts,
  feeds: statuspageFeeds,
  pages: statuspagePages,
})
