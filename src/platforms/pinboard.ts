import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['pinboard.in', 'www.pinboard.in'] }

// A tag feed repeats `t:{tag}` once per tag, so `tags` holds each segment with its prefix, as
// `['t:js', 't:css']`.
const tagRegex = /^t:[^/]+$/

const isTags = (value: string): boolean => {
  return value.split('/').every((segment) => tagRegex.test(segment))
}

const checks = { tags: isTags }

// A feed answers the same with or without its trailing slash.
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
  { key: 'source', main: 'https://feeds.pinboard.in/rss/u:{username}{/tags*}/from:{source}/' },
  { key: 'source', main: 'https://feeds.pinboard.in/rss/u:{username}/from:{source}/' },
  // These rows go after the source rows their paths overlap.
  { key: 'user-tag', main: 'https://feeds.pinboard.in/rss/u:{username}{/tags*}/' },
  {
    key: 'private-tag',
    main: 'https://feeds.pinboard.in/rss/secret:{token}/u:{username}{/tags*}/',
  },
  { key: 'tag', main: 'https://feeds.pinboard.in/rss{/tags*}/' },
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
  feeds: defineFeedUrls('pinboard', feeds, { checks, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages),
} satisfies Platform
