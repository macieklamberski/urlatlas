import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['jimdofree.com'] }

// A site on its own domain is known only by its header, so its feeds are built here but not
// claimed. A post's tag links the blog narrowed to that tag, `/?tag={tag}`.
const feeds = defineFeedUrls(
  'jimdo',
  [
    { key: 'blog', main: '{scheme}://{host}/rss/blog' },
    { key: 'blog-tag', main: '{scheme}://{host}/rss/blog/{tag}' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const jimdo = {
  hosts,
  feeds,
} satisfies Platform
