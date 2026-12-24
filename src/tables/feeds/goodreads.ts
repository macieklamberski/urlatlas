import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  {
    key: 'shelf',
    main: '{scheme}://www.goodreads.com/review/list_rss/{userId}?shelf={shelf}',
  },
  { key: 'reviews', main: '{scheme}://www.goodreads.com/review/list_rss/{userId}' },
  { key: 'updates', main: '{scheme}://www.goodreads.com/user/updates_rss/{userId}' },
])

/** @deprecated Goodreads retired its feeds, every list_rss url answers 404. */
export const goodreads = defineFeedUrls('goodreads', feeds)
