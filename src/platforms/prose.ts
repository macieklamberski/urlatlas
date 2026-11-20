import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['prose.sh'] }

const feeds = defineFeedUrls(
  'prose',
  [
    {
      key: 'discovery',
      main: 'https://prose.sh/rss',
      aliases: ['https://prose.sh/rss.atom'],
    },
    {
      key: 'tag',
      main: '{scheme}://{host}/rss?tag={tag}',
      aliases: [
        '{scheme}://{host}/atom?tag={tag}',
        '{scheme}://{host}/rss.xml?tag={tag}',
        '{scheme}://{host}/feed.xml?tag={tag}',
        '{scheme}://{host}/atom.xml?tag={tag}',
      ],
    },
    {
      key: 'blog',
      main: '{scheme}://{host}/rss',
      aliases: [
        '{scheme}://{host}/atom',
        '{scheme}://{host}/rss.xml',
        '{scheme}://{host}/feed.xml',
        '{scheme}://{host}/atom.xml',
      ],
    },
  ],
  {
    hosts: { tenants: hosts.tenants },
    isWwwTenant: true,
  },
)

export const prose = {
  hosts,
  feeds,
} satisfies Platform
