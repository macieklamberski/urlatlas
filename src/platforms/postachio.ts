import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['postach.io'] }

const feeds = defineFeedUrls(
  'postachio',
  [
    {
      key: 'posts',
      main: '{scheme}://{host}/feed.xml',
      aliases: ['{scheme}://{host}/feed'],
    },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const postachio = {
  hosts,
  feeds,
} satisfies Platform
