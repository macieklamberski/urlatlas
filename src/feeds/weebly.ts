import { checks, hosts } from '../pages/weebly.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A site's default blog sits under /blog. `/{page}.html/feed` redirects to `/{page}/feed`.
const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://{host}/{page}/feed',
    aliases: ['{scheme}://{host}/{page}.html/feed'],
  },
  { key: 'blog', main: '{scheme}://{host}/blog/feed', isBuildOnly: true },
])

export const weebly = defineFeedUrls('weebly', feeds, {
  hosts,
  checks,
  lenient: { tenantWww: true, trailingSlash: true },
})
