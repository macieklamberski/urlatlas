import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['plurk.com', 'www.plurk.com'] }

const feeds = feedRows([
  { key: 'responses', main: 'https://www.plurk.com/p/{postId}.xml' },
  // A user page links this spelling, and the feed names the `/user/` one as its self link.
  {
    key: 'plurks',
    main: 'https://www.plurk.com/{username}.xml',
    aliases: ['https://www.plurk.com/user/{username}.xml'],
  },
])

const pages = pageRows([])

export const plurk = {
  hosts,
  feeds: defineFeedUrls('plurk', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
