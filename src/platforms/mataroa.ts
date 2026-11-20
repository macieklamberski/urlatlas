import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['mataroa.blog'] }

const feeds = defineFeedUrls('mataroa', [{ key: 'blog', main: '{scheme}://{host}/rss/' }], {
  hosts: { tenants: hosts.tenants },
})

export const mataroa = {
  hosts,
  feeds,
} satisfies Platform
