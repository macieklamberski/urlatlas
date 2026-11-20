import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['zenfolio.com'] }

// A custom domain is known only by its markers, so its feeds are built here but not claimed.
const feeds = defineFeedUrls(
  'zenfolio',
  [
    { key: 'recent', main: '{scheme}://{host}/recent.rss', format: 'rss' },
    { key: 'recent', main: '{scheme}://{host}/recent.atom', format: 'atom' },
    { key: 'featured', main: '{scheme}://{host}/featured.rss', format: 'rss' },
    { key: 'featured', main: '{scheme}://{host}/featured.atom', format: 'atom' },
    { key: 'blog', main: '{scheme}://{host}/blog.rss', format: 'rss' },
    { key: 'blog', main: '{scheme}://{host}/blog.atom', format: 'atom' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const zenfolio = {
  hosts,
  feeds,
} satisfies Platform
