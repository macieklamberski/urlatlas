import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['blog.csdn.net'] }

// blog.csdn.net serves the feed of rss.csdn.net under the same path, and redirects `rss/list`
// to it.
const feeds = feedRows([
  {
    key: 'blog',
    main: 'https://rss.csdn.net/{username}/rss/map',
    aliases: [
      'https://blog.csdn.net/{username}/rss/map',
      'https://blog.csdn.net/{username}/rss/list',
    ],
  },
])

const pages = pageRows([{ key: 'blog', main: 'https://blog.csdn.net/{username}/{*}' }])

export const csdn = {
  hosts,
  feeds: defineFeedUrls('csdn', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
