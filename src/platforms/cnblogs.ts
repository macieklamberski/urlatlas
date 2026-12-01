import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['cnblogs.com', 'www.cnblogs.com'] }

// A username carries no dot: a dotted segment such as skins.aspx is a file of the site.
const checks = { username: dotlessRegex }

const feeds = feedRows([
  { key: 'posts', main: 'https://www.cnblogs.com/{username}/rss' },
  // The posts feed answers 302 to this spelling, under the blog's numeric id, which names no
  // username.
  { key: 'posts', main: 'https://feed.cnblogs.com/blog/u/{blogId}/rss' },
])

const pages = pageRows([{ key: 'blog', main: 'https://www.cnblogs.com/{username}{/tail*}' }])

export const cnblogsFeeds = defineFeedUrls('cnblogs', feeds, {
  checks,
  lenient: { trailingSlash: true },
})

export const cnblogsPages = definePageUrls(pages, { checks })

export const cnblogs = definePlatform({
  hosts,
  feeds: cnblogsFeeds,
  pages: cnblogsPages,
})
