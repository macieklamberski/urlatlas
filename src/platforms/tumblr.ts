import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['tumblr.com', 'www.tumblr.com'], tenants: ['tumblr.com'] }

// `?format=rss` holds the posts as the theme renders them, `/podcast` the audio posts. Both
// answer a plain request with a browser check. `/podcast/rss` is a spelling of the podcast.
const feeds = feedRows([
  { key: 'tag', main: '{scheme}://{host}/tagged/{tag}/rss' },
  { key: 'posts', main: '{scheme}://{host}/rss' },
  { key: 'theme-posts', main: '{scheme}://{host}/?format=rss' },
  {
    key: 'podcast',
    main: '{scheme}://{host}/podcast',
    aliases: ['{scheme}://{host}/podcast/rss'],
  },
])

const pages = pageRows([])

export const tumblr = {
  hosts,
  feeds: defineFeedUrls('tumblr', feeds, { hosts: { tenants: hosts.tenants } }),
  pages: definePageUrls(pages, { hosts: { tenants: hosts.tenants } }),
} satisfies Platform
