import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = {
  tenants: [
    'hautetfort.com',
    'blogspirit.com',
    'blog.blogspirit-business.com',
    'blogspirit-business.com',
  ],
}

const feeds = feedRows([
  { key: 'category', main: '{scheme}://{host}/{category}/index.rss' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/index.rss', format: 'rss' },
])

// A category page sits one segment deep or under /archives/category. A dotted segment is a file.
const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}/archives/category/{category}/{*}' },
  { key: 'category', main: '{scheme}://{host}/{category}', checks: { category: dotlessRegex } },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
])

export const hautetfort = {
  hosts,
  feeds: defineFeedUrls('hautetfort', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
