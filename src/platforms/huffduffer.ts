import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['huffduffer.com', 'www.huffduffer.com'] }

// `/search/rss` answers the search feed with no query, so it is no user's feed.
const isUsername = (value: string): boolean => {
  return !isAnyOf(value, 'search')
}

const checks = { username: isUsername, id: digitsRegex }

// `/new/{format}` and `/popular/{format}` read before `/{username}/{format}`, so the site-wide
// feeds keep their own keys. A huffduff id is digits.
const feeds = feedRows([
  { key: 'new', main: 'https://huffduffer.com/new/rss', format: 'rss' },
  { key: 'new', main: 'https://huffduffer.com/new/atom', format: 'atom' },
  { key: 'new', main: 'https://huffduffer.com/new/json', format: 'json' },
  { key: 'popular', main: 'https://huffduffer.com/popular/rss', format: 'rss' },
  { key: 'popular', main: 'https://huffduffer.com/popular/atom', format: 'atom' },
  { key: 'popular', main: 'https://huffduffer.com/popular/json', format: 'json' },
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: 'https://huffduffer.com/search/rss?q={query}', format: 'rss' },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://huffduffer.com/search/atom?q={query}',
    format: 'atom',
  },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://huffduffer.com/search/json?q={query}',
    format: 'json',
  },
  { key: 'huffduffs', main: 'https://huffduffer.com/{username}/rss', format: 'rss' },
  { key: 'huffduffs', main: 'https://huffduffer.com/{username}/atom', format: 'atom' },
  { key: 'huffduffs', main: 'https://huffduffer.com/{username}/json', format: 'json' },
  {
    key: 'related',
    main: 'https://huffduffer.com/{username}/{id}/related/rss',
    format: 'rss',
  },
  {
    key: 'related',
    main: 'https://huffduffer.com/{username}/{id}/related/atom',
    format: 'atom',
  },
  {
    key: 'related',
    main: 'https://huffduffer.com/{username}/{id}/related/json',
    format: 'json',
  },
  {
    key: 'collective',
    main: 'https://huffduffer.com/{username}/collective/rss',
    format: 'rss',
  },
  {
    key: 'collective',
    main: 'https://huffduffer.com/{username}/collective/atom',
    format: 'atom',
  },
  {
    key: 'collective',
    main: 'https://huffduffer.com/{username}/collective/json',
    format: 'json',
  },
])

const pages = pageRows([
  { key: 'home', main: 'https://huffduffer.com' },
  { key: 'popular', main: 'https://huffduffer.com/popular/{*}' },
  { key: 'search', main: 'https://huffduffer.com/search/{*}?q={query}' },
  { key: 'search', main: 'https://huffduffer.com/search/{*}' },
  { key: 'collective', main: 'https://huffduffer.com/{username}/collective/{*}' },
  { key: 'related', main: 'https://huffduffer.com/{username}/{id}/related/{*}' },
  { key: 'huffduff', main: 'https://huffduffer.com/{username}/{id}/{*}' },
  { key: 'profile', main: 'https://huffduffer.com/{username}/{*}' },
])

export const huffduffer = {
  hosts,
  feeds: defineFeedUrls('huffduffer', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
