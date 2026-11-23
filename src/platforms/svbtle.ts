import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['svbtle.com'] }

// A blog on a custom domain is known only by its marker, so its feed is built here but claimed
// only on Svbtle's own domain.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/feed' }])

const pages = pageRows([])

export const svbtle = {
  hosts,
  feeds: defineFeedUrls('svbtle', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
