import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['fireside.fm'] }

const feeds = [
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
] as const

const pages = [] as const

export const fireside = {
  hosts,
  feeds: defineFeedUrls('fireside', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
