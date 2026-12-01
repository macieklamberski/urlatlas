import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['www.blogger.com', 'blogger.com', 'beta.blogger.com'] }

// The parameters of Blogger's feed API that select or order entries. `category` gives the posts
// under a label, as the `/-/{label}` path does, and `path` the one post at a permalink.
// `redirect=false` stops a blog with FeedBurner set up from redirecting its feed there.
export const feedParams = [
  'category',
  'path',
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

// A feed URL keeps these and drops every other parameter.
export const feedQuery = `{?${feedParams.join()}}`
// The same parameters behind the `alt` a row writes itself.
export const altFeedQuery = `{&${feedParams.join()}}`

// Blogger serves every feed of a blog under the blog's id on www.blogger.com. The id names no
// blog host, so these feeds are no alias of a blogspot.com one.
const feeds = feedRows([
  // `alt=atom` names the default feed. `alt=json` gives the entries as JSON, not a feed, and an
  // empty `alt` an error, so no row reads either.
  {
    key: 'feed',
    main: `https://www.blogger.com/feeds{/feedPath*}${feedQuery}`,
    format: 'atom',
    aliases: [
      `https://www.blogger.com/feeds{/feedPath*}?alt=atom${altFeedQuery}`,
      `https://beta.blogger.com/feeds{/feedPath*}${feedQuery}`,
      `https://beta.blogger.com/feeds{/feedPath*}?alt=atom${altFeedQuery}`,
    ],
  },
  {
    key: 'feed',
    main: `https://www.blogger.com/feeds{/feedPath*}?alt=rss${altFeedQuery}`,
    format: 'rss',
    aliases: [`https://beta.blogger.com/feeds{/feedPath*}?alt=rss${altFeedQuery}`],
  },
])

const sites = pageRows([
  {
    key: 'site',
    main: 'https://www.blogger.com/{+rest}',
    aliases: ['https://beta.blogger.com/{+rest}'],
  },
  { key: 'site', main: 'https://www.blogger.com', aliases: ['https://beta.blogger.com'] },
])

const pages = pageRows([])

export const bloggerFeeds = defineFeedUrls('blogger', feeds, { isQueryKept: false })

export const bloggerPages = definePageUrls(pages)

export const blogger = definePlatform({
  hosts,
  feeds: bloggerFeeds,
  sites: /* @__PURE__ */ defineTable(sites),
  pages: bloggerPages,
})
