import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['cnblogs.com', 'www.cnblogs.com'] }

// A username carries no dot: a dotted segment such as skins.aspx is a file of the site.
const feedChecks = { username: dotlessRegex }
const pageChecks = feedChecks

const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://www.cnblogs.com/{username}/rss',
    aliases: [
      // The posts feed answers 302 to this spelling, under the blog's numeric id.
      'https://feed.cnblogs.com/blog/u/{blogId}/rss',
    ],
  },
])

const pages = pageRows([{ key: 'blog', main: 'https://www.cnblogs.com/{username}{/tail*}' }])

export const cnblogs = {
  hosts,
  feeds: defineFeedUrls('cnblogs', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
