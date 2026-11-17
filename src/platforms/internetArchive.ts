import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = ['archive.org', 'www.archive.org']

const feeds = definePlatformFeeds([
  {
    key: 'internet-archive:collection',
    template: 'https://archive.org/services/collection-rss.php?collection={collection}',
  },
  {
    key: 'internet-archive:collection',
    template: 'https://cors.archive.org/services/collection-rss.php?collection={collection}',
    isAlias: true,
  },
  {
    key: 'internet-archive:search',
    template: 'https://archive.org/services/collection-rss.php?query={query}',
  },
  {
    key: 'internet-archive:search',
    template: 'https://cors.archive.org/services/collection-rss.php?query={query}',
    isAlias: true,
  },
  // Claimed only: the advanced search serves the same items as the search feed.
  {
    key: 'internet-archive:search',
    template: 'https://archive.org/advancedsearch.php?output=rss&q={query}',
    isAlias: true,
  },
  // A collection's forum is named by the collection identifier, so `resolve` builds it on the
  // collection page.
  {
    key: 'internet-archive:forum',
    template: 'https://archive.org/iathreads/posts-display-new.php?forum={forum}&mode=rss',
  },
  {
    key: 'internet-archive:forum',
    template: 'https://cors.archive.org/iathreads/posts-display-new.php?forum={forum}&mode=rss',
    isAlias: true,
  },
  // Claimed only: the media type feed names a value no page here gives.
  {
    key: 'internet-archive:mediatype',
    template: 'https://archive.org/services/collection-rss.php?mediatype={mediatype}',
  },
  {
    key: 'internet-archive:mediatype',
    template: 'https://cors.archive.org/services/collection-rss.php?mediatype={mediatype}',
    isAlias: true,
  },
  // An account page names the account, and the feed answers where the account's screen name is
  // its handle.
  {
    key: 'internet-archive:bookmarks',
    template: 'https://archive.org/bookmarks/{user}?output=rss',
  },
])

export const internetArchive = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
