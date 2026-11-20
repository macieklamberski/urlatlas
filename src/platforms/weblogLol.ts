import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['weblog.lol'] }

const feeds = defineFeedUrls(
  'weblog-lol',
  [
    { key: 'posts', main: '{scheme}://{host}/rss.xml', format: 'rss' },
    { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
    { key: 'posts', main: '{scheme}://{host}/feed.json', format: 'json' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const weblogLol = {
  hosts,
  feeds,
} satisfies Platform
