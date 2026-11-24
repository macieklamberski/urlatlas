import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A wiki is known only by its markup, so its feeds are built on the script URL and claimed on no
// host. The query form answers under clean URLs, path info and the bare script alike.
const groupRegex = /^\p{Lu}[\p{L}\d_]*(?:-[\p{L}\d_]+)*$/u

const feeds = feedRows([
  { key: 'group-changes', main: '{root}?n={group}.RecentChanges&action=rss', format: 'rss' },
  {
    key: 'group-changes',
    main: '{root}?n={group}.RecentChanges&action=atom',
    format: 'atom',
  },
  { key: 'site-changes', main: '{root}?n=Site.AllRecentChanges&action=rss', format: 'rss' },
  {
    key: 'site-changes',
    main: '{root}?n=Site.AllRecentChanges&action=atom',
    format: 'atom',
  },
])

// A page is named `{group}.{page}` or `{group}/{page}` in `n`, or in the path after the script. A
// group opens with a capital, so the first such segment ends the script path.
const pages = pageRows([
  { key: 'page', main: '{root}?n={group}.{page}' },
  { key: 'page', main: '{root}?n={group}/{page}' },
  { key: 'page', main: '{root}?n={group}' },
  { key: 'page', main: '{root}/{group}/{*}', checks: { group: groupRegex } },
  { key: 'home', main: '{root}' },
])

export const pmwiki = {
  feeds: defineFeedUrls('pmwiki', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
