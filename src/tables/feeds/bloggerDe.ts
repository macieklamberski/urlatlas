import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/bloggerDe.js'

// `/topics/{topic}/rss` serves the posts feed unfiltered, while `/rss?topic={topic}` narrows it to
// the topic. `/rss?show=all` adds the comments to the posts.
const feeds = feedRows([
  { key: 'posts-comments', main: '{scheme}://{host}/rss?show=all' },
  { key: 'topic', main: '{scheme}://{host}/rss?topic={topic}' },
  {
    key: 'posts',
    main: '{scheme}://{host}/rss',
    aliases: ['{scheme}://{host}/topics/{topic}/rss'],
  },
])

export const bloggerDe = defineFeedUrls('blogger-de', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
