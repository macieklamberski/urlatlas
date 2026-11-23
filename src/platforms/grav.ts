import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A site is self-hosted on any domain, so the table only builds its feeds. The site root has no
// path to suffix, so its feed is `/.rss`.
const feeds = feedRows([
  { key: 'page', main: '{root}/{path*}.rss', format: 'rss' },
  { key: 'page', main: '{root}/.rss', format: 'rss' },
  { key: 'page', main: '{root}/{path*}.atom', format: 'atom' },
  { key: 'page', main: '{root}/.atom', format: 'atom' },
])

// Grav serves `/blog.html` as the `/blog` page, whose feed is `/blog.rss`, and pages a listing
// with a `page:{n}` parameter.
const pages = pageRows([
  { key: 'home', main: '{root}' },
  { key: 'home', main: '{root}/page:{n}', checks: { n: digitsRegex } },
  { key: 'page', main: '{root}/{path*}/page:{n}', checks: { n: digitsRegex } },
  { key: 'page', main: '{root}/{path*}.html' },
  { key: 'page', main: '{root}/{path*}' },
])

export const grav = {
  feeds: defineFeedUrls('grav', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
