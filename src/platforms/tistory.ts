import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['tistory.com'] }

const feeds = defineFeedUrls(
  'tistory',
  [
    {
      key: 'blog',
      main: '{scheme}://{host}/rss',
      aliases: ['{scheme}://{host}/feed', '{scheme}://{host}/index.xml'],
    },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const tistory = {
  hosts,
  feeds,
} satisfies Platform
