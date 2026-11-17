import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['www.blogger.com', 'blogger.com', 'beta.blogger.com'] }

// The parameters of Blogger's feed API that select or order entries. `redirect=false` stops a
// blog with FeedBurner set up from redirecting its feed there. `v`, the old API version, and any
// `alt` a row does not set name the same feed.
export const feedParams = [
  'max-results',
  'start-index',
  'orderby',
  'redirect',
  'published-min',
  'published-max',
  'updated-min',
  'updated-max',
  'q',
]

// Blogger serves every feed of a blog under the blog's id on www.blogger.com. The id names no
// blog host, so these feeds are no alias of a blogspot.com one.
const feeds = defineFeedUrls(
  'blogger',
  [
    {
      key: 'feed',
      main: 'https://www.blogger.com/feeds/{path*}',
      format: 'atom',
      aliases: ['https://beta.blogger.com/feeds/{path*}'],
    },
    {
      key: 'feed',
      main: 'https://www.blogger.com/feeds/{path*}?alt=rss',
      format: 'rss',
      aliases: ['https://beta.blogger.com/feeds/{path*}?alt=rss'],
    },
  ],
  { keptParams: feedParams },
)

const sites = defineUrls([
  { key: 'site', main: 'https://www.blogger.com', aliases: ['https://beta.blogger.com'] },
])

export const blogger = {
  hosts,
  feeds,
  sites,
} satisfies Platform
