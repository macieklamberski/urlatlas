import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['nethouse.ru', 'nethouse.me'] }

const feeds = defineFeedUrls(
  'nethouse',
  [
    { key: 'news', main: '{scheme}://{host}/posts/rss' },
    { key: 'articles', main: '{scheme}://{host}/articles/rss' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const nethouse = {
  hosts,
  feeds,
} satisfies Platform
