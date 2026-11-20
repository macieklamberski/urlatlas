import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// stpg.dev is OpenStatus's short domain, and serves every status page under the same slug.
const hosts = { tenants: ['openstatus.dev', 'stpg.dev'] }

// A status page is known by its markup, so its feeds are built on any origin, and claimed only on
// a tenant of OpenStatus's own domains, since a custom domain does not name the platform.
const feeds = [
  { key: 'updates', main: '{root}/feed/rss', format: 'rss' },
  { key: 'updates', main: '{root}/feed/atom', format: 'atom' },
] as const

const pages = [] as const

export const openstatus = {
  hosts,
  feeds: defineFeedUrls('openstatus', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
