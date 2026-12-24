import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/postype.js'

// A subdomain feed redirects to the channel feed on www.postype.com, and http to https.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://www.postype.com/@{channel}/rss',
    aliases: ['{scheme}://{channel}.postype.com/rss', '{scheme}://{host}/rss'],
  },
])

export const postype = defineFeedUrls('postype', feeds, {
  hosts: { tenant: hosts.tenant },
  lenient: { trailingSlash: true },
})
