import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['b.hatena.ne.jp'] }

// The `all` category is the whole list, which has rows of its own.
const categories = [
  'economics',
  'entertainment',
  'fun',
  'game',
  'general',
  'it',
  'knowledge',
  'life',
  'social',
]

// A Hatena ID starts with a letter and holds letters, digits, underscores and hyphens.
const usernameRegex = /^[a-z][\w-]*$/i

const isCategory = (value: string): boolean => {
  return isAnyOf(value, categories)
}

const checks = { category: isCategory, username: usernameRegex }

// A search feed carries the filters its page carries, in the page's own query.
// A site feed carries the site's whole path, and answers the same with or without a trailing slash.
const feeds = feedRows([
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
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: 'https://b.hatena.ne.jp/q/{query}?mode=rss{&filters*}' },
  { key: 'bookmarks', main: 'https://b.hatena.ne.jp/{username}/bookmark.rss' },
  { key: 'user-tag', main: 'https://b.hatena.ne.jp/{username}/bookmark.rss?tag={tag}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'site', main: 'https://b.hatena.ne.jp/site{/site*}?mode=rss&sort={sort}' },
  { key: 'site', main: 'https://b.hatena.ne.jp/site{/site*}?mode=rss' },
])

const pages = pageRows([])

export const hatenaBookmark = {
  hosts,
  feeds: defineFeedUrls('hatena-bookmark', feeds, { checks, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { checks }),
} satisfies Platform
