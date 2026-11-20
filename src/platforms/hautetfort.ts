import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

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

const pages = [] as const

export const hautetfort = {
  hosts,
  feeds: defineFeedUrls('hautetfort', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
