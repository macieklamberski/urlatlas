import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['travellerspoint.com'] }

const feeds = [
  {
    key: 'posts',
    main: '{scheme}://{host}/atom.xml',
    aliases: ['{scheme}://{host}/rss.xml'],
  },
] as const

const pages = [] as const

export const travellerspoint = {
  hosts,
  feeds: defineFeedUrls('travellerspoint', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
