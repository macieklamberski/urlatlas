import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['tistory.com'] }

const feeds = [
  {
    key: 'blog',
    main: '{scheme}://{host}/rss',
    aliases: ['{scheme}://{host}/feed', '{scheme}://{host}/index.xml'],
  },
] as const

const pages = [] as const

export const tistory = {
  hosts,
  feeds: defineFeedUrls('tistory', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
