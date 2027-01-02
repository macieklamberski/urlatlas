import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/blogmn.js'

// A blog links `/rss/`, and the feed names `/feeds/posts/` as its own address.
const feeds = feedRows([
  {
    key: 'all-posts',
    main: '{scheme}://www.blogmn.net/feeds/posts/',
    aliases: ['{scheme}://www.blogmn.net/rss/'],
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/feeds/posts/',
    aliases: ['{scheme}://{host}/rss/'],
  },
  { key: 'comments', main: '{scheme}://{host}/feeds/comments/' },
])

export const blogmn = defineFeedUrls('blogmn', feeds, {
  hosts: { tenant: hosts.tenant },
  lenient: { trailingSlash: true },
  isQueryKept: false,
})
