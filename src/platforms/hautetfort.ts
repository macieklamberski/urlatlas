import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = {
  tenants: [
    'hautetfort.com',
    'blogspirit.com',
    'blog.blogspirit-business.com',
    'blogspirit-business.com',
  ],
}

const feeds = defineFeedUrls(
  'hautetfort',
  [
    { key: 'category', main: '{scheme}://{host}/{category}/index.rss' },
    { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
    { key: 'posts', main: '{scheme}://{host}/index.rss', format: 'rss' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const hautetfort = {
  hosts,
  feeds,
} satisfies Platform
