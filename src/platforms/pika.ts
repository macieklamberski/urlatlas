import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['pika.page'] }

const feeds = defineFeedUrls(
  'pika',
  [
    {
      key: 'posts',
      main: '{scheme}://{host}/posts_feed',
      format: 'atom',
      aliases: ['{scheme}://{host}/posts_feed.atom', '{scheme}://{host}/feed'],
    },
    { key: 'posts', main: '{scheme}://{host}/posts_feed.rss', format: 'rss' },
    {
      key: 'tag',
      main: '{scheme}://{host}/tag/{tag}/feed',
      format: 'atom',
      aliases: ['{scheme}://{host}/tag/{tag}/feed.atom'],
    },
    { key: 'tag', main: '{scheme}://{host}/tag/{tag}/feed.rss', format: 'rss' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const pika = {
  hosts,
  feeds,
} satisfies Platform
