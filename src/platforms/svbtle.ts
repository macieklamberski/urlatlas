import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['svbtle.com'] }

// A blog on a custom domain is known only by its marker, so its feed is built here but claimed
// only on Svbtle's own domain.
const feeds = defineFeedUrls('svbtle', [{ key: 'posts', main: '{scheme}://{host}/feed' }], {
  hosts: { tenants: hosts.tenants },
})

export const svbtle = {
  hosts,
  feeds,
} satisfies Platform
