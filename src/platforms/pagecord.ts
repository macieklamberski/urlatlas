import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['pagecord.com'] }

const feeds = [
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
] as const

const pages = [] as const

export const pagecord = {
  hosts,
  feeds: defineFeedUrls('pagecord', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
