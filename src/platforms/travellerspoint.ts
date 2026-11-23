import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['travellerspoint.com'] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/atom.xml',
    aliases: ['{scheme}://{host}/rss.xml'],
  },
])

const pages = pageRows([])

export const travellerspoint = {
  hosts,
  feeds: defineFeedUrls('travellerspoint', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
