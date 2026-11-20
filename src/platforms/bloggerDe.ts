import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['blogger.de'] }

// `/topics/{topic}/rss` serves the posts feed unfiltered, while `/rss?topic={topic}` narrows it to
// the topic. `/rss?show=all` adds the comments to the posts.
const feeds = defineFeedUrls(
  'blogger-de',
  [
    {
      key: 'posts',
      main: '{scheme}://{host}/rss',
      aliases: ['{scheme}://{host}/topics/{topic}/rss'],
    },
    { key: 'posts-comments', main: '{scheme}://{host}/rss?show=all' },
    { key: 'topic', main: '{scheme}://{host}/rss?topic={topic}' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const bloggerDe = {
  hosts,
  feeds,
} satisfies Platform
