import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['bloggang.com', 'www.bloggang.com'], tenants: ['bloggang.com'] }

const feeds = defineFeedUrls('bloggang', [{ key: 'posts', main: '{scheme}://{host}/rss' }], {
  hosts: { tenants: hosts.tenants },
})

export const bloggang = {
  hosts,
  feeds,
} satisfies Platform
