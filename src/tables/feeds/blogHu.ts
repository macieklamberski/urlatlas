import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/blogHu.js'

// Blogs serve `/rss`, `/comments/rss`, `/comments/comments/rss` and `/comments/comments/rss2` with
// the items of the `rss2` feeds their pages link.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/rss2',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss', '{scheme}://{host}/xml/rss2'],
  },
  { key: 'posts', main: '{scheme}://{host}/atom', format: 'atom' },
  {
    key: 'comments',
    main: '{scheme}://{host}/comments/rss2',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/comments/rss',
      '{scheme}://{host}/comments/comments/rss',
      '{scheme}://{host}/comments/comments/rss2',
    ],
  },
  { key: 'comments', main: '{scheme}://{host}/comments/atom', format: 'atom' },
  {
    key: 'post-comments',
    main: '{scheme}://{host}/{year}/{month}/{day}/{slug}/rss2',
    format: 'rss',
  },
  {
    key: 'post-comments',
    main: '{scheme}://{host}/{year}/{month}/{day}/{slug}/atom',
    format: 'atom',
  },
  { key: 'tag', main: '{scheme}://{host}/rss/tags/{tag}', format: 'rss' },
  { key: 'tag', main: '{scheme}://{host}/atom/tags/{tag}', format: 'atom' },
  // A user feed with a `token` query is the same feed signed for one reader.
  { key: 'user', main: '{scheme}://blog.hu/user/{userId}/rss' },
])

// No feed of blog.hu changes with a parameter, so a main URL keeps none.
export const blogHu = defineFeedUrls('blog-hu', feeds, {
  hosts: { tenant: hosts.tenant },
  checks,
  isQueryKept: false,
  lenient: { tenantWww: true, trailingSlash: true },
})
