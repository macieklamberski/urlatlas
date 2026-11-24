import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['travellerspoint.com'] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/atom.xml',
    aliases: ['{scheme}://{host}/rss.xml'],
  },
])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' }])

export const travellerspoint = {
  hosts,
  feeds: defineFeedUrls('travellerspoint', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
