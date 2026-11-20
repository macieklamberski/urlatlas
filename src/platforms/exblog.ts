import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['exblog.jp'] }

const feeds = defineFeedUrls(
  'exblog',
  [
    { key: 'category', main: '{scheme}://{host}/i{category}/index.xml', format: 'rss' },
    { key: 'category', main: '{scheme}://{host}/i{category}/atom.xml', format: 'atom' },
    { key: 'posts', main: '{scheme}://{host}/index.xml', format: 'rss' },
    { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
  ],
  { hosts: { tenants: hosts.tenants } },
)

export const exblog = {
  hosts,
  feeds,
} satisfies Platform
