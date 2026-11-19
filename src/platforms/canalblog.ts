import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['canalblog.com'] }

const feeds = defineFeedUrls('canalblog', [{ key: 'posts', main: '{scheme}://{host}/rss' }], {
  hosts: { tenants: hosts.tenants },
})

export const canalblog = {
  hosts,
  feeds,
} satisfies Platform
