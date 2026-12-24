import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/internetArchive.js'

const feeds = feedRows([
  {
    key: 'collection',
    main: '{scheme}://archive.org/services/collection-rss.php?collection={collection}',
    aliases: ['{scheme}://{host}/services/collection-rss.php?collection={collection}'],
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: '{scheme}://archive.org/services/collection-rss.php?query={query}',
    aliases: ['{scheme}://{host}/services/collection-rss.php?query={query}'],
  },
  // Removal candidate: a feed of the reader's own search.
  // A row of its own: the advanced search reads `rows` and `fl[]`, which the search feed ignores,
  // so the two serve the same items only without them.
  {
    key: 'search',
    main: '{scheme}://archive.org/advancedsearch.php?q={query}&output=rss',
    aliases: ['{scheme}://{host}/advancedsearch.php?q={query}&output=rss'],
  },
  // A collection's forum is named by the collection identifier, so `resolve` builds it on the
  // collection page.
  {
    key: 'forum',
    main: '{scheme}://archive.org/iathreads/posts-display-new.php?forum={forum}&mode=rss',
    aliases: ['{scheme}://{host}/iathreads/posts-display-new.php?forum={forum}&mode=rss'],
  },
  // Claimed only: the media type feed names a value no page here gives.
  {
    key: 'mediatype',
    main: '{scheme}://archive.org/services/collection-rss.php?mediatype={mediatype}',
    aliases: ['{scheme}://{host}/services/collection-rss.php?mediatype={mediatype}'],
  },
  // An account page names the account, and the feed answers where the account's screen name is
  // its handle.
  {
    key: 'bookmarks',
    main: '{scheme}://archive.org/bookmarks/{user}?output=rss',
    aliases: ['{scheme}://{host}/bookmarks/{user}?output=rss'],
  },
])

export const internetArchive = defineFeedUrls('internet-archive', feeds, { hosts })
