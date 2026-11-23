import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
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

const feeds = [
  { key: 'category', main: '{scheme}://{host}/{category}/index.rss' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/index.rss', format: 'rss' },
] as const

// A category page sits one segment deep or under /archives/category. A dotted segment is a file.
const pages = [
  { key: 'category', main: '{scheme}://{host}/archives/category/{category}/{*}' },
  { key: 'category', main: '{scheme}://{host}/{category}', checks: { category: dotlessRegex } },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
] as const

export const hautetfort = {
  hosts,
  feeds: defineFeedUrls('hautetfort', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
