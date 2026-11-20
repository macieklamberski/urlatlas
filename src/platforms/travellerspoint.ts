import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['travellerspoint.com'] }

const feeds = defineFeedUrls(
  'travellerspoint',
  [
    {
      key: 'posts',
      main: '{scheme}://{host}/atom.xml',
      aliases: ['{scheme}://{host}/rss.xml'],
    },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const travellerspoint = {
  hosts,
  feeds,
} satisfies Platform
