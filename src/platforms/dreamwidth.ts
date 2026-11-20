import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['dreamwidth.org'] }

const feeds = defineFeedUrls(
  'dreamwidth',
  [
    { key: 'posts-tag', main: '{scheme}://{host}/data/rss?tag={tag}', format: 'rss' },
    { key: 'posts-tag', main: '{scheme}://{host}/data/atom?tag={tag}', format: 'atom' },
    { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss' },
    { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom' },
    { key: 'userpics', main: '{scheme}://{host}/data/userpics', format: 'atom' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const dreamwidth = {
  hosts,
  feeds,
} satisfies Platform
