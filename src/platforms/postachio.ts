import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['postach.io'] }

const feeds = [
  {
    key: 'posts',
    main: '{scheme}://{host}/feed.xml',
    aliases: ['{scheme}://{host}/feed'],
  },
] as const

const pages = [] as const

export const postachio = {
  hosts,
  feeds: defineFeedUrls('postachio', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
