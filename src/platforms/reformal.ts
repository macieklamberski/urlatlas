import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['reformal.ru', 'idea.informer.com'] }

// A project serves the same feed with an `ia` idea id in the query, which the table reads as an
// extra parameter.
const feeds = [{ key: 'feedback', main: '{scheme}://{host}/proj/rss' }] as const

const pages = [] as const

export const reformal = {
  hosts,
  feeds: defineFeedUrls('reformal', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
