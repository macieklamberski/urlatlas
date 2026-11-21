import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['goodreads.com', 'www.goodreads.com'] }

const feeds = feedRows([
  {
    key: 'shelf',
    main: 'https://www.goodreads.com/review/list_rss/{userId}?shelf={shelf}',
  },
  { key: 'reviews', main: 'https://www.goodreads.com/review/list_rss/{userId}' },
  { key: 'updates', main: 'https://www.goodreads.com/user/updates_rss/{userId}' },
  // A `key` parameter carries the account owner's private token, which no page gives, so these
  // rows only claim the feed.
  {
    key: 'private-shelf',
    main: 'https://www.goodreads.com/review/list_rss/{userId}?key={key}&shelf={shelf}',
  },
  {
    key: 'private-reviews',
    main: 'https://www.goodreads.com/review/list_rss/{userId}?key={key}',
  },
  {
    key: 'private-updates',
    main: 'https://www.goodreads.com/user/updates_rss/{userId}?key={key}',
  },
])

const pages = pageRows([])

export const goodreads = {
  hosts,
  feeds: defineFeedUrls('goodreads', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
