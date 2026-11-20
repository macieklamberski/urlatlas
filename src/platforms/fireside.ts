import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['fireside.fm'] }

const feeds = defineFeedUrls(
  'fireside',
  [
    {
      key: 'podcast',
      main: 'https://feeds.fireside.fm/{slug}/rss',
      format: 'rss',
      aliases: [
        // `/rss` on a show's own host answers 301 to its feed on feeds.fireside.fm.
        '{scheme}://{host}/rss',
      ],
    },
    { key: 'podcast', main: '{scheme}://{host}/json', format: 'json' },
    { key: 'tag', main: '{scheme}://{host}/tags/{tag}/rss' },
    { key: 'blog', main: '{scheme}://{host}/articles/rss' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const fireside = {
  hosts,
  feeds,
} satisfies Platform
