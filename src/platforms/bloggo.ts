import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['bloggo.nu'] }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed/' },
  { key: 'post-comments', main: '{scheme}://{host}/{slug}/feed/' },
])

// A post sits one segment deep.
const pages = pageRows([
  { key: 'post', main: '{scheme}://{host}/{slug}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const bloggoFeeds = defineFeedUrls('bloggo', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const bloggoPages = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })

export const bloggo = definePlatform({
  hosts,
  feeds: bloggoFeeds,
  pages: bloggoPages,
})
