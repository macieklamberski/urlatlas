import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['sblo.jp'] }

const feeds = defineFeedUrls(
  'sakura-blog',
  [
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
  ],
  {
    hosts: { tenants: hosts.tenants },
    isWwwTenantPrefix: true,
  },
)

export const sakuraBlog = {
  hosts,
  feeds,
} satisfies Platform
