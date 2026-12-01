import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// Business blogs sit under blog.blogspirit-business.com, which comes before its parent so their
// name reads as one label.
const hosts = {
  tenant: [
    'hautetfort.com',
    'blogspirit.com',
    'blog.blogspirit-business.com',
    'blogspirit-business.com',
  ],
}

// Blog hosts serve no certificate for their own name, so the feeds stay on http.
const feeds = feedRows([
  { key: 'category', main: 'http://{host}/{category}/index.rss' },
  { key: 'posts', main: 'http://{host}/atom.xml', format: 'atom' },
  { key: 'posts', main: 'http://{host}/index.rss', format: 'rss' },
])

// A category page sits one segment deep or under /archives/category. A dotted segment is a file.
const pages = pageRows([
  { key: 'category', main: '{scheme}://{blog}.{domain}/archives/category/{category}{/tail*}' },
  {
    key: 'category',
    main: '{scheme}://{blog}.{domain}/{category}',
    checks: { category: dotlessRegex },
  },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const hautetfortFeeds = defineFeedUrls('hautetfort', feeds, { hosts })

export const hautetfortPages = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })

export const hautetfort = definePlatform({
  hosts,
  feeds: hautetfortFeeds,
  pages: hautetfortPages,
})
