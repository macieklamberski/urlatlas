import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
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

// A page answers the same with or without its trailing slash. A user page narrows by tags and a
// source, as the user's feeds do. A site-wide tag page is tags alone, `/recent` is the recent
// list, and every other page reads as the popular list.
const pages = pageRows([
  { key: 'source', main: 'https://pinboard.in/u:{username}{/tags*}/from:{source}' },
  { key: 'source', main: 'https://pinboard.in/u:{username}/from:{source}' },
  { key: 'user-tag', main: 'https://pinboard.in/u:{username}{/tags*}' },
  { key: 'user', main: 'https://pinboard.in/u:{username}{/tail*}' },
  { key: 'tag', main: 'https://pinboard.in{/tags*}' },
  { key: 'recent', main: 'https://pinboard.in/recent' },
  { key: 'popular', main: 'https://pinboard.in{/tail*}' },
])

export const pinboardFeeds = defineFeedUrls('pinboard', feeds, {
  checks,
  lenient: { trailingSlash: true },
})

export const pinboardPages = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

export const pinboard = definePlatform({
  hosts,
  feeds: pinboardFeeds,
  pages: pinboardPages,
})
