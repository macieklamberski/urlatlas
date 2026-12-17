import { checks } from '../pages/odysee.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  {
    key: 'videos',
    main: 'https://odysee.com/$/rss/@{name}:{claimId}',
    aliases: [
      // The same feed with the claim ID as its own path segment.
      'https://odysee.com/$/rss/@{name}/{claimId}',
    ],
  },
])

export const odysee = defineFeedUrls('odysee', feeds, { checks })
