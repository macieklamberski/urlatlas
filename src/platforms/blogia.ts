import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['blogia.com'] }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed.xml' },
  { key: 'comments', main: '{scheme}://{host}/comentarios.xml' },
])

const pages = pageRows([])

export const blogia = {
  hosts,
  feeds: defineFeedUrls('blogia', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
