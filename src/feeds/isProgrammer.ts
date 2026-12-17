import { checks, hosts } from '../pages/isProgrammer.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The blog hosts refuse connections on port 443, and every page links its feeds over http.
const feeds = feedRows([
  { key: 'post-comments', main: '{scheme}://{host}/posts/{postId}.rss' },
  {
    key: 'posts',
    main: '{scheme}://{host}/feed',
    aliases: [
      '{scheme}://{host}/posts.rss',
      '{scheme}://{host}/feed.rss',
      '{scheme}://{host}/rss',
      '{scheme}://{host}/?format=rss',
    ],
  },
  { key: 'comments', main: '{scheme}://{host}/comments.rss' },
  { key: 'messages', main: '{scheme}://{host}/messages.rss' },
  { key: 'site', main: '{scheme}://{host}/site.rss' },
])

export const isProgrammer = defineFeedUrls('is-programmer', feeds, {
  defaults: { scheme: 'http' },
  hosts,
  checks,
  lenient: { trailingSlash: true, tenantWww: false },
})
