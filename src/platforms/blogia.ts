import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['blogia.com'] }

const feeds = [
  { key: 'posts', main: '{scheme}://{host}/feed.xml' },
  { key: 'comments', main: '{scheme}://{host}/comentarios.xml' },
] as const

const pages = [] as const

export const blogia = {
  hosts,
  feeds: defineFeedUrls('blogia', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
