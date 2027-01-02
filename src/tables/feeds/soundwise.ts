import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  {
    key: 'soundcast',
    main: '{scheme}://app.mysoundwise.com/rss/{soundcastId}',
    aliases: ['{scheme}://mysoundwise.com/rss/{soundcastId}'],
  },
])

export const soundwise = defineFeedUrls('soundwise', feeds, { lenient: { trailingSlash: true } })
