import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['weebly.com'] }

const feeds = defineFeedUrls('weebly', [{ key: 'blog', main: '{scheme}://{host}/{page}/feed' }], {
  hosts: { tenants: hosts.tenants },
})

export const weebly = {
  hosts,
  feeds,
} satisfies Platform
