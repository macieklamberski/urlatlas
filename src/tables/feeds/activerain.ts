import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The case of a blog name counts: another one opens the home page.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://activerain.com/blogs/{blog}/rss',
    aliases: ['{scheme}://activerain.com/blogs/{blog}/rss.xml'],
    format: 'rss',
  },
  { key: 'posts', main: '{scheme}://activerain.com/blogs/{blog}/atom', format: 'atom' },
  {
    key: 'all-posts',
    main: '{scheme}://activerain.com/index.rss',
    aliases: ['{scheme}://activerain.com/index.rss.xml'],
    format: 'rss',
  },
])

export const activerain = defineFeedUrls('activerain', feeds, {
  lenient: { trailingSlash: true },
  isQueryKept: false,
})
