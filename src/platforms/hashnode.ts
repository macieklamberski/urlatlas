import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['hashnode.dev', 'hashnode.com'] }

const feeds = defineFeedUrls('hashnode', [{ key: 'blog', main: '{scheme}://{host}/rss.xml' }], {
  hosts: { tenants: hosts.tenants },
})

export const hashnode = {
  hosts,
  feeds,
} satisfies Platform
