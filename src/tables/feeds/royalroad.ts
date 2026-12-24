import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/royalroad.js'

// The fiction page advertises /syndication/{id}. The chapter page links /fiction/syndication/{id},
// which serves the same feed. A `count` only caps how many chapters the feed lists.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'fiction',
    main: '{scheme}://www.royalroad.com/syndication/{fictionId}?count={count}',
  },
  {
    key: 'fiction',
    main: '{scheme}://www.royalroad.com/syndication/{fictionId}',
    aliases: ['{scheme}://www.royalroad.com/fiction/syndication/{fictionId}'],
  },
])

export const royalroad = defineFeedUrls('royalroad', feeds, { checks })
