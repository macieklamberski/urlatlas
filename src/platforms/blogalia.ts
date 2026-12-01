import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['blogalia.com'] }

// `www` is a tenant, as `www.blogalia.com` is Blogalia's own news blog.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/rdf.xml', format: 'rdf' },
  { key: 'posts', main: '{scheme}://{host}/rss20.xml', format: 'rss' },
])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const blogalia = definePlatform({
  hosts,
  feeds: defineFeedUrls('blogalia', feeds, { hosts, isWwwTenant: true }),
  pages: definePageUrls(pages, { hosts, isWwwTenant: true }),
})
