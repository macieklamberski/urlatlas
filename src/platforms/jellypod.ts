import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['jellypod.com'] }

const feeds = defineFeedUrls('jellypod', [{ key: 'podcast', main: '{scheme}://{host}/rss' }], {
  hosts: { tenants: hosts.tenants },
})

export const jellypod = {
  hosts,
  feeds,
} satisfies Platform
