import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['jimdofree.com'] }

// A site on its own domain is known only by its header, so its feeds are built here but not
// claimed. A post's tag links the blog narrowed to that tag, `/?tag={tag}`.
const feeds = [
  { key: 'blog', main: '{scheme}://{host}/rss/blog' },
  { key: 'blog-tag', main: '{scheme}://{host}/rss/blog/{tag}' },
] as const

const pages = [] as const

export const jimdo = {
  hosts,
  feeds: defineFeedUrls('jimdo', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
