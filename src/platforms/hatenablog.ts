import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = {
  tenants: [
    'hatenablog.com',
    'hatenablog.jp',
    'hateblo.jp',
    'hatenadiary.com',
    'hatenadiary.jp',
    'hatenadiary.org',
  ],
}

const feeds = defineFeedUrls(
  'hatenablog',
  [
    { key: 'posts', main: '{scheme}://{host}/rss', format: 'rss' },
    { key: 'posts', main: '{scheme}://{host}/feed', format: 'atom' },
    {
      key: 'category',
      main: '{scheme}://{host}/rss/category/{category}',
      format: 'rss',
    },
    {
      key: 'category',
      main: '{scheme}://{host}/feed/category/{category}',
      format: 'atom',
    },
    { key: 'author', main: '{scheme}://{host}/rss/author/{author}', format: 'rss' },
    { key: 'author', main: '{scheme}://{host}/feed/author/{author}', format: 'atom' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const hatenablog = {
  hosts,
  feeds,
} satisfies Platform
