import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// A site on any host is known only by its generator tag, which a feed URL does not carry, so the
// feeds are built under the site root and never claimed.
const feeds = feedRows([
  { key: 'section', main: '{root}/rss?section={section}', format: 'rss' },
  { key: 'section', main: '{root}/atom?section={section}', format: 'atom' },
  { key: 'category', main: '{root}/rss?category={category}', format: 'rss' },
  { key: 'category', main: '{root}/atom?category={category}', format: 'atom' },
  { key: 'posts', main: '{root}/rss', format: 'rss' },
  { key: 'posts', main: '{root}/atom', format: 'atom' },
])

// A page is read under the site root its feed link names. A clean URL names the section first and
// a category under `/category/`, and a messy one names them in `?s=` and `?c=` on any path. An
// author page and a file download belong to the whole site, and a dotted segment is a file.
const pages = pageRows([
  { key: 'category', main: '{root}{/tail*}?c={category}' },
  { key: 'section', main: '{root}{/tail*}?s={section}' },
  { key: 'category', main: '{root}/category/{category}{/tail*}' },
  { key: 'author', main: '{root}/author/{author}{/tail*}' },
  { key: 'download', main: '{root}/file_download/{id}{/tail*}' },
  { key: 'section', main: '{root}/{section}{/tail*}', checks: { section: dotlessRegex } },
  { key: 'site', main: '{root}{/tail*}' },
])

export const textpattern = {
  feeds: defineFeedUrls('textpattern', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
