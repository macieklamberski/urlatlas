import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A blogger's own host, as `alice.blog.sme.sk`, redirects its feed to the path under the same name.
const feedHosts = { tenant: ['blog.sme.sk'] }

const feeds = feedRows([
  { key: 'site', main: '{scheme}://blog.sme.sk/rss' },
  {
    key: 'posts',
    main: '{scheme}://blog.sme.sk/{username}/rss',
    aliases: ['{scheme}://{username}.blog.sme.sk/rss'],
  },
])

export const smeBlog = defineFeedUrls('sme-blog', feeds, { hosts: feedHosts })
