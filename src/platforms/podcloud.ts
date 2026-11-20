import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['lepodcast.fr'] }

const feeds = defineFeedUrls(
  'podcloud',
  [{ key: 'podcast', main: '{scheme}://{host}/rss', aliases: ['{scheme}://{host}/feed'] }],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const podcloud = {
  hosts,
  feeds,
} satisfies Platform
