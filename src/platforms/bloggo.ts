import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['bloggo.nu'] }

// The about page belongs to the blog, not to a post.
const blogPaths = ['about']

const feeds = defineFeedUrls(
  'bloggo',
  [
    { key: 'posts', main: '{scheme}://{host}/feed/' },
    { key: 'post-comments', main: '{scheme}://{host}/{slug}/feed/' },
  ],
  {
    hosts: { tenants: hosts.tenants },
    checks: { slug: (value) => !isAnyOf(value, blogPaths) },
  },
)

export const bloggo = {
  hosts,
  feeds,
} satisfies Platform
