import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['b.hatena.ne.jp'] }

// A search feed carries the filters its page carries, in the page's own query.
// A site feed carries the site's whole path, and answers the same with or without a trailing slash.
const feeds = defineFeedUrls('hatena-bookmark', [
  {
    key: 'hot',
    main: 'https://b.hatena.ne.jp/hotentry.rss',
    aliases: ['https://b.hatena.ne.jp/hotentry/all.rss'],
  },
  { key: 'hot-category', main: 'https://b.hatena.ne.jp/hotentry/{category}.rss' },
  {
    key: 'new',
    main: 'https://b.hatena.ne.jp/entrylist.rss',
    aliases: ['https://b.hatena.ne.jp/entrylist/all.rss'],
  },
  { key: 'new-category', main: 'https://b.hatena.ne.jp/entrylist/{category}.rss' },
  { key: 'search', main: 'https://b.hatena.ne.jp/q/{query}?{filters}&mode=rss' },
  { key: 'bookmarks', main: 'https://b.hatena.ne.jp/{username}/bookmark.rss' },
  {
    key: 'user-tag',
    main: 'https://b.hatena.ne.jp/{username}/bookmark.rss?tag={tag}',
  },
  { key: 'site', main: 'https://b.hatena.ne.jp/site/{site*}?sort={sort}&mode=rss' },
  { key: 'site', main: 'https://b.hatena.ne.jp/site/{site*}?mode=rss' },
])

export const hatenaBookmark = {
  hosts,
  feeds,
} satisfies Platform
