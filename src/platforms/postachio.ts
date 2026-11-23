import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['postach.io'] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/feed.xml',
    aliases: ['{scheme}://{host}/feed'],
  },
])

const pages = pageRows([])

export const postachio = {
  hosts,
  feeds: defineFeedUrls('postachio', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
