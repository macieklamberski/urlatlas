import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['pinboard.in', 'www.pinboard.in'] }

const feeds = feedRows([
  { key: 'bookmarks', main: 'https://feeds.pinboard.in/rss/u:{username}/' },
  // A private feed, whose token only its owner knows, so it is claimed and never built.
  {
    key: 'private-bookmarks',
    main: 'https://feeds.pinboard.in/rss/secret:{token}/u:{username}/',
  },
  { key: 'recent', main: 'https://feeds.pinboard.in/rss/recent/' },
  { key: 'popular', main: 'https://feeds.pinboard.in/rss/popular/' },
  // Bookmarks saved from one source, as `from:twitter`, with or without tags. The row with tags
  // comes first, so a page with tags builds it.
  {
    key: 'source',
    main: 'https://feeds.pinboard.in/rss/u:{username}/t:{tags*}/from:{source}/',
  },
  { key: 'source', main: 'https://feeds.pinboard.in/rss/u:{username}/from:{source}/' },
  // A tag feed repeats `t:{tag}` once per tag, so `tags` holds them joined by `/t:`. These rows go
  // after the source rows their paths overlap.
  { key: 'user-tag', main: 'https://feeds.pinboard.in/rss/u:{username}/t:{tags*}/' },
  {
    key: 'private-tag',
    main: 'https://feeds.pinboard.in/rss/secret:{token}/u:{username}/t:{tags*}/',
  },
  { key: 'tag', main: 'https://feeds.pinboard.in/rss/t:{tags*}/' },
  // The network and starred feeds exist only as private feeds.
  {
    key: 'network',
    main: 'https://feeds.pinboard.in/rss/secret:{token}/u:{username}/network/',
  },
  {
    key: 'starred',
    main: 'https://feeds.pinboard.in/rss/secret:{token}/u:{username}/starred/',
  },
])

const pages = pageRows([])

export const pinboard = {
  hosts,
  feeds: defineFeedUrls('pinboard', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
