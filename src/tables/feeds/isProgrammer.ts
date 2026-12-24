import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/isProgrammer.js'

// The blog hosts refuse connections on port 443, and every page links its feeds over http.
const feeds = feedRows([
  { key: 'post-comments', main: 'http://{host}/posts/{postId}.rss' },
  {
    key: 'posts',
    main: 'http://{host}/feed',
    aliases: [
      'http://{host}/posts.rss',
      'http://{host}/feed.rss',
      'http://{host}/rss',
      'http://{host}/?format=rss',
    ],
  },
  { key: 'comments', main: 'http://{host}/comments.rss' },
  { key: 'messages', main: 'http://{host}/messages.rss' },
  { key: 'site', main: 'http://{host}/site.rss' },
])

export const isProgrammer = defineFeedUrls('is-programmer', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true, tenantWww: false },
})
