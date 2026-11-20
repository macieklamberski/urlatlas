import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['blog.canpan.info'] }

const feeds = feedRows([
  { key: 'posts', main: 'https://blog.canpan.info/{blog}/index2_0.xml', format: 'rss' },
  { key: 'posts', main: 'https://blog.canpan.info/{blog}/index1_0.rdf', format: 'rdf' },
])

const pages = pageRows([{ key: 'blog', main: 'https://blog.canpan.info/{blog}/{*}' }])

export const canpan = {
  hosts,
  feeds: defineFeedUrls('canpan', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
