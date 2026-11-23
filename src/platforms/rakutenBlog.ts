import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['plaza.rakuten.co.jp'] }

// A blog name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

// A blog page links its feed under `/rss/`, and the feed host serves the same feed at the blog's
// root too, so the table reads both paths.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://api.plaza.rakuten.ne.jp/{username}/rss/',
    aliases: ['https://api.plaza.rakuten.ne.jp/{username}/'],
  },
])

const pages = pageRows([{ key: 'blog', main: 'https://plaza.rakuten.co.jp/{username}/{*}' }])

export const rakutenBlog = {
  hosts,
  feeds: defineFeedUrls('rakuten-blog', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
