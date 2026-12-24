import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/odysee.js'

const feeds = feedRows([
  {
    key: 'videos',
    main: '{scheme}://odysee.com/$/rss/@{name}:{claimId}',
    aliases: [
      // The same feed with the claim ID as its own path segment.
      '{scheme}://odysee.com/$/rss/@{name}/{claimId}',
    ],
  },
  // The retired LBRY hosts redirect to odysee.com. A build stops at the row above, so this row
  // only reads.
  {
    key: 'videos',
    main: '{scheme}://odysee.com/$/rss/@{name}:{claimId}',
    aliases: [
      '{scheme}://lbry.tv/$/rss/@{name}:{claimId}',
      '{scheme}://lbry.tv/$/rss/@{name}/{claimId}',
      '{scheme}://open.lbry.com/$/rss/@{name}:{claimId}',
      '{scheme}://open.lbry.com/$/rss/@{name}/{claimId}',
    ],
  },
])

export const odysee = defineFeedUrls('odysee', feeds, { hosts, checks })
