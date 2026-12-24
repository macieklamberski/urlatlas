import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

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
    main: `{scheme}://www.blogger.com/feeds{/feedPath*}${feedQuery}`,
    format: 'atom',
    aliases: [
      `{scheme}://www.blogger.com/feeds{/feedPath*}?alt=atom${altFeedQuery}`,
      `{scheme}://beta.blogger.com/feeds{/feedPath*}${feedQuery}`,
      `{scheme}://beta.blogger.com/feeds{/feedPath*}?alt=atom${altFeedQuery}`,
    ],
  },
  {
    key: 'feed',
    main: `{scheme}://www.blogger.com/feeds{/feedPath*}?alt=rss${altFeedQuery}`,
    format: 'rss',
    aliases: [`{scheme}://beta.blogger.com/feeds{/feedPath*}?alt=rss${altFeedQuery}`],
  },
])

export const blogger = defineFeedUrls('blogger', feeds, { isQueryKept: false })
