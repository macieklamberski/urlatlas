import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// An instance on any host is known only by its markup, which a feed URL does not carry, so the
// feeds are built under the instance root and never claimed. A single-user instance serves its
// one blog at the root, so its rows have no blog segment.
const feeds = feedRows([
  { key: 'tag', main: '{root}/{blog}/tag:{tag}/feed/' },
  { key: 'tag', main: '{root}/tag:{tag}/feed/' },
  { key: 'blog', main: '{root}/{blog}/feed/' },
  { key: 'blog', main: '{root}/feed/' },
  { key: 'reader', main: '{root}/read/feed/' },
])

// A first segment names a blog, and a single-user instance serves its tag, language, page and
// archive routes at the root. An instance is read under its origin.
const pages = pageRows([
  { key: 'tag', main: '{root}/tag:{tag}/{*}' },
  { key: 'blog', main: '{root}/lang:{lang}/{*}' },
  { key: 'blog', main: '{root}/page/{page}/{*}', checks: { page: digitsRegex } },
  { key: 'blog', main: '{root}/archive' },
  { key: 'tag', main: '{root}/{blog}/tag:{tag}/{*}' },
  { key: 'blog', main: '{root}/{blog}/{*}' },
  { key: 'home', main: '{root}' },
])

export const writefreely = {
  feeds: defineFeedUrls('writefreely', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
