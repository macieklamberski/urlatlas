import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['plaza.rakuten.co.jp'] }

// A blog name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const feedChecks = { username: dotlessRegex }
const pageChecks = feedChecks

// A blog page links its feed under `/rss/`, and the feed host serves the same feed at the blog's
// root too, so the table reads both paths.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://api.plaza.rakuten.ne.jp/{username}/rss/',
    aliases: ['https://api.plaza.rakuten.ne.jp/{username}/'],
  },
])

const pages = pageRows([{ key: 'blog', main: 'https://plaza.rakuten.co.jp/{username}{/tail*}' }])

export const rakutenBlog = {
  hosts,
  feeds: defineFeedUrls('rakuten-blog', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
