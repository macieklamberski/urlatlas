import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['podomatic.com', 'www.podomatic.com'], tenants: ['podomatic.com'] }

const feeds = defineFeedUrls(
  'podomatic',
  [
    {
      key: 'show',
      main: '{scheme}://{host}/rss2.xml',
      aliases: ['{scheme}://{host}/archive/rss2.xml'],
    },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const podomatic = {
  hosts,
  feeds,
} satisfies Platform
