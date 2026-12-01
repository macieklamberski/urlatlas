import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['posthaven.com'] }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/posts.atom' },
  // Posthaven serves an undocumented per-tag Atom feed.
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}.atom' },
])

const pages = pageRows([
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const posthavenFeeds = defineFeedUrls('posthaven', feeds, { hosts })

export const posthavenPages = definePageUrls(pages, { hosts })

export const posthaven = definePlatform({
  hosts,
  feeds: posthavenFeeds,
  pages: posthavenPages,
})
