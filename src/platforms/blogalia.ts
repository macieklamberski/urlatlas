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

export const blogaliaFeeds = defineFeedUrls('blogalia', feeds, { hosts, isWwwTenant: true })

export const blogaliaPages = definePageUrls(pages, { hosts, isWwwTenant: true })

export const blogalia = definePlatform({
  hosts,
  feeds: blogaliaFeeds,
  pages: blogaliaPages,
})
