import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  // A `key` parameter carries the account owner's private token, which no page gives, so these
  // rows only claim the feed.
  {
    key: 'private-shelf',
    main: '{scheme}://www.goodreads.com/review/list_rss/{userId}?key={key}&shelf={shelf}',
  },
  {
    key: 'shelf',
    main: '{scheme}://www.goodreads.com/review/list_rss/{userId}?shelf={shelf}',
  },
  {
    key: 'private-reviews',
    main: '{scheme}://www.goodreads.com/review/list_rss/{userId}?key={key}',
  },
  { key: 'reviews', main: '{scheme}://www.goodreads.com/review/list_rss/{userId}' },
  {
    key: 'private-updates',
    main: '{scheme}://www.goodreads.com/user/updates_rss/{userId}?key={key}',
  },
  { key: 'updates', main: '{scheme}://www.goodreads.com/user/updates_rss/{userId}' },
])

/** @deprecated Goodreads retired its feeds, every list_rss url answers 404. */
export const goodreads = defineFeedUrls('goodreads', feeds)
