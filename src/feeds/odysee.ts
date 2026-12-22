import { checks, hosts } from '../pages/odysee.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  {
    key: 'videos',
    main: '{scheme}://odysee.com/$/rss/@{name}:{claimId}',
    aliases: [
      // The same feed with the claim ID as its own path segment.
      '{scheme}://odysee.com/$/rss/@{name}/{claimId}',
      '{scheme}://{host}/$/rss/@{name}:{claimId}',
      '{scheme}://{host}/$/rss/@{name}/{claimId}',
    ],
  },
])

export const odysee = defineFeedUrls('odysee', feeds, { hosts, checks })
