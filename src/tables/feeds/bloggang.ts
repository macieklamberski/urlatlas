import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts, isBlogLabel } from '../pages/bloggang.js'

// A page on www names the blog in its query, so its feed host is built from the blog name.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{username}.bloggang.com/rss',
    checks: { username: isBlogLabel },
  },
  { key: 'posts', main: '{scheme}://{host}/rss' },
])

export const bloggang = defineFeedUrls('bloggang', feeds, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { trailingSlash: true },
})
