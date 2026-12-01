import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { noLeadingAtRegex } from '../utils/urls.js'

const hosts = { exact: ['archive.org', 'www.archive.org'] }

const feeds = feedRows([
  {
    key: 'collection',
    main: 'https://archive.org/services/collection-rss.php?collection={collection}',
    aliases: ['https://cors.archive.org/services/collection-rss.php?collection={collection}'],
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://archive.org/services/collection-rss.php?query={query}',
    aliases: ['https://cors.archive.org/services/collection-rss.php?query={query}'],
  },
  // Removal candidate: a feed of the reader's own search.
  // A row of its own: the advanced search reads `rows` and `fl[]`, which the search feed ignores,
  // so the two serve the same items only without them.
  { key: 'search', main: 'https://archive.org/advancedsearch.php?q={query}&output=rss' },
  // A collection's forum is named by the collection identifier, so `resolve` builds it on the
  // collection page.
  {
    key: 'forum',
    main: 'https://archive.org/iathreads/posts-display-new.php?forum={forum}&mode=rss',
    aliases: ['https://cors.archive.org/iathreads/posts-display-new.php?forum={forum}&mode=rss'],
  },
  // Claimed only: the media type feed names a value no page here gives.
  {
    key: 'mediatype',
    main: 'https://archive.org/services/collection-rss.php?mediatype={mediatype}',
    aliases: ['https://cors.archive.org/services/collection-rss.php?mediatype={mediatype}'],
  },
  // An account page names the account, and the feed answers where the account's screen name is
  // its handle.
  { key: 'bookmarks', main: 'https://archive.org/bookmarks/{user}?output=rss' },
])

// An account is `/details/@{user}` and a collection `/details/{collection}`, with nothing behind
// it. A `sin` search runs over full text, captions or captures, which the search feed does not.
const pages = pageRows([
  { key: 'account', main: 'https://archive.org/details/@{user}{/tail*}' },
  {
    key: 'collection',
    main: 'https://archive.org/details/{collection}',
    checks: { collection: noLeadingAtRegex },
  },
  { key: 'textSearch', main: 'https://archive.org/search?query={query}&sin={sin}' },
  { key: 'search', main: 'https://archive.org/search?query={query}' },
])

export const internetArchiveFeeds = defineFeedUrls('internet-archive', feeds)

export const internetArchivePages = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true },
})

export const internetArchive = definePlatform({
  hosts,
  feeds: internetArchiveFeeds,
  pages: internetArchivePages,
})
