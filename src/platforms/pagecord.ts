import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['pagecord.com'] }

const feeds = defineFeedUrls(
  'pagecord',
  [
    {
      key: 'blog',
      main: '{scheme}://{host}/feed.xml',
      aliases: ['{scheme}://{host}/feed', '{scheme}://{host}/feed.rss'],
    },
    {
      key: 'tag',
      main: '{scheme}://{host}/feed.xml?tag={tag}',
      aliases: ['{scheme}://{host}/feed?tag={tag}', '{scheme}://{host}/feed.rss?tag={tag}'],
    },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const pagecord = {
  hosts,
  feeds,
} satisfies Platform
