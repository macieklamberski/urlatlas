import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['weblog.lol'] }

// An http feed redirects to the blog's https home page, not to the feed.
const feeds = feedRows([
  { key: 'posts', main: 'https://{host}/rss.xml', format: 'rss' },
  { key: 'posts', main: 'https://{host}/atom.xml', format: 'atom' },
  { key: 'posts', main: 'https://{host}/feed.json', format: 'json' },
])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const weblogLolFeeds = defineFeedUrls('weblog-lol', feeds, { hosts })

export const weblogLolPages = definePageUrls(pages, { hosts })

export const weblogLol = definePlatform({
  hosts,
  feeds: weblogLolFeeds,
  pages: weblogLolPages,
})
