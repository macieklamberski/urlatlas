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
  // The about page belongs to the blog, not to a post.
  { key: 'blog', main: '{scheme}://{host}/about' },
  { key: 'post', main: '{scheme}://{host}/{slug}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const bloggo = definePlatform({
  hosts,
  feeds: defineFeedUrls('bloggo', feeds, {
    hosts,
    lenient: { tenantWww: true, trailingSlash: true },
  }),
  pages: definePageUrls(pages, { hosts, lenient: { trailingSlash: true, textCase: true } }),
})
