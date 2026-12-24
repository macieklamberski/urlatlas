import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// An instance runs on its own domain and is known only by its marker, so its feeds are built here
// but not claimed.
const feeds = feedRows([
  // A shelf is also served under `shelf`, with the same items, and the feed links its page under
  // `books`.
  {
    key: 'shelf',
    main: '{scheme}://{host}{/base*}/user/{username}/books/{shelf}/rss',
    aliases: ['{scheme}://{host}{/base*}/user/{username}/shelf/{shelf}/rss'],
  },
  { key: 'activity', main: '{scheme}://{host}{/base*}/user/{username}/rss' },
  { key: 'reviews', main: '{scheme}://{host}{/base*}/user/{username}/rss-reviews' },
  { key: 'quotes', main: '{scheme}://{host}{/base*}/user/{username}/rss-quotes' },
  { key: 'comments', main: '{scheme}://{host}{/base*}/user/{username}/rss-comments' },
])

export const bookwyrm = defineFeedUrls('bookwyrm', feeds, { lenient: { trailingSlash: true } })
