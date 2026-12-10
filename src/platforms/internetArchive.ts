import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { noLeadingAtRegex } from '../utils/urls.js'

// cors.archive.org serves every feed path archive.org serves. The retired web1, feeds, webdev,
// recall and movie0 hosts answer 301 to the same path on archive.org.
const hosts = {
  exact: [
    'archive.org',
    'www.archive.org',
    'cors.archive.org',
    'web1.archive.org',
    'feeds.archive.org',
    'webdev.archive.org',
    'recall.archive.org',
    'movie0.archive.org',
  ],
}

const feeds = feedRows([
  {
    key: 'collection',
    main: 'https://archive.org/services/collection-rss.php?collection={collection}',
    aliases: ['{scheme}://{host}/services/collection-rss.php?collection={collection}'],
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://archive.org/services/collection-rss.php?query={query}',
    aliases: ['{scheme}://{host}/services/collection-rss.php?query={query}'],
  },
  // Removal candidate: a feed of the reader's own search.
  // A row of its own: the advanced search reads `rows` and `fl[]`, which the search feed ignores,
  // so the two serve the same items only without them.
  {
    key: 'search',
    main: 'https://archive.org/advancedsearch.php?q={query}&output=rss',
    aliases: ['{scheme}://{host}/advancedsearch.php?q={query}&output=rss'],
  },
  // A collection's forum is named by the collection identifier, so `resolve` builds it on the
  // collection page.
  {
    key: 'forum',
    main: 'https://archive.org/iathreads/posts-display-new.php?forum={forum}&mode=rss',
    aliases: ['{scheme}://{host}/iathreads/posts-display-new.php?forum={forum}&mode=rss'],
  },
  // Claimed only: the media type feed names a value no page here gives.
  {
    key: 'mediatype',
    main: 'https://archive.org/services/collection-rss.php?mediatype={mediatype}',
    aliases: ['{scheme}://{host}/services/collection-rss.php?mediatype={mediatype}'],
  },
  // An account page names the account, and the feed answers where the account's screen name is
  // its handle.
  {
    key: 'bookmarks',
    main: 'https://archive.org/bookmarks/{user}?output=rss',
    aliases: ['{scheme}://{host}/bookmarks/{user}?output=rss'],
  },
])

// An account is `/details/@{user}` and a collection `/details/{collection}`, with nothing behind
// it. A `sin` search runs over full text, captions or captures, which the search feed does not.
const pages = urlRows([
  { key: 'account', main: 'https://archive.org/details/@{user}{/tail*}' },
  {
    key: 'collection',
    main: 'https://archive.org/details/{collection}',
    checks: { collection: noLeadingAtRegex },
  },
  { key: 'textSearch', main: 'https://archive.org/search?query={query}&sin={sin}' },
  { key: 'search', main: 'https://archive.org/search?query={query}' },
])

export const internetArchive = definePlatform({
  hosts,
  feeds: defineFeedUrls('internet-archive', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts, lenient: { trailingSlash: true, textCase: true } }),
})
