import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = {
  tenants: [
    'hatenablog.com',
    'hatenablog.jp',
    'hateblo.jp',
    'hatenadiary.com',
    'hatenadiary.jp',
    'hatenadiary.org',
  ],
}

const feeds = [
  { key: 'posts', main: '{scheme}://{host}/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/feed', format: 'atom' },
  {
    key: 'category',
    main: '{scheme}://{host}/rss/category/{category}',
    format: 'rss',
  },
  {
    key: 'category',
    main: '{scheme}://{host}/feed/category/{category}',
    format: 'atom',
  },
  { key: 'author', main: '{scheme}://{host}/rss/author/{author}', format: 'rss' },
  { key: 'author', main: '{scheme}://{host}/feed/author/{author}', format: 'atom' },
] as const

const pages = [
  { key: 'category', main: '{scheme}://{host}/archive/category/{category}/{*}' },
  { key: 'author', main: '{scheme}://{host}/archive/author/{author}/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
] as const

export const hatenablog = {
  hosts,
  feeds: defineFeedUrls('hatenablog', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
