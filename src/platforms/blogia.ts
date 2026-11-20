import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['blogia.com'] }

const feeds = defineFeedUrls(
  'blogia',
  [
    { key: 'posts', main: '{scheme}://{host}/feed.xml' },
    { key: 'comments', main: '{scheme}://{host}/comentarios.xml' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const blogia = {
  hosts,
  feeds,
} satisfies Platform
