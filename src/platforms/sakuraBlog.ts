import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['sblo.jp'] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/index20.rdf',
    format: 'rss',
    aliases: [
      // A blog made since the platform's redesign serves its posts at `/rss.xml` alone, and an
      // older blog answers 404 there. It is built under the page's own origin, since a newer blog
      // serves https and redirects http there.
      '{root}/rss.xml',
    ],
  },
  { key: 'posts', main: '{scheme}://{host}/index.rdf', format: 'rdf' },
])

const pages = pageRows([])

export const sakuraBlog = {
  hosts,
  feeds: defineFeedUrls('sakura-blog', feeds, { hosts, isWwwTenantPrefix: true }),
  pages: defineUrls(pages, { hosts, isWwwTenantPrefix: true }),
} satisfies Platform
