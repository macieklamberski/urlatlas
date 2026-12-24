import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'recent', main: '{scheme}://api.observablehq.com/documents/public.rss' },
  { key: 'trending', main: '{scheme}://api.observablehq.com/documents/trending.rss' },
  {
    key: 'collection',
    main: '{scheme}://api.observablehq.com/collection/@{owner}/{collection}.rss',
  },
  { key: 'notebooks', main: '{scheme}://api.observablehq.com/documents/@{owner}.rss' },
])

export const observable = defineFeedUrls('observable', feeds)
