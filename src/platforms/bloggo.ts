import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['bloggo.nu'] }

const feeds = defineFeedUrls(
  'bloggo',
  [
    { key: 'posts', main: '{scheme}://{host}/feed/' },
    { key: 'post-comments', main: '{scheme}://{host}/{slug}/feed/' },
  ],
  { hosts: { tenants: hosts.tenants } },
)

export const bloggo = {
  hosts,
  feeds,
} satisfies Platform
