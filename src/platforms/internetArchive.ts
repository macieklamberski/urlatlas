import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = { exact: ['archive.org', 'www.archive.org'] }

const feeds = definePlatformFeeds([
  {
    key: 'internet-archive:collection',
    main: 'https://archive.org/services/collection-rss.php?collection={collection}',
    aliases: ['https://cors.archive.org/services/collection-rss.php?collection={collection}'],
  },
  {
    key: 'internet-archive:search',
    main: 'https://archive.org/services/collection-rss.php?query={query}',
    aliases: [
      'https://cors.archive.org/services/collection-rss.php?query={query}',
      // Claimed only: the advanced search serves the same items as the search feed.
      'https://archive.org/advancedsearch.php?output=rss&q={query}',
    ],
  },
  // A collection's forum is named by the collection identifier, so `resolve` builds it on the
  // collection page.
  {
    key: 'internet-archive:forum',
    main: 'https://archive.org/iathreads/posts-display-new.php?forum={forum}&mode=rss',
    aliases: ['https://cors.archive.org/iathreads/posts-display-new.php?forum={forum}&mode=rss'],
  },
  // Claimed only: the media type feed names a value no page here gives.
  {
    key: 'internet-archive:mediatype',
    main: 'https://archive.org/services/collection-rss.php?mediatype={mediatype}',
    aliases: ['https://cors.archive.org/services/collection-rss.php?mediatype={mediatype}'],
  },
  // An account page names the account, and the feed answers where the account's screen name is
  // its handle.
  { key: 'internet-archive:bookmarks', main: 'https://archive.org/bookmarks/{user}?output=rss' },
])

export const internetArchive = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
