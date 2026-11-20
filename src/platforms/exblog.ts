import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['exblog.jp'] }

// A category id is digits.
const checks = { category: digitsRegex }

const feeds = feedRows([
  { key: 'category', main: '{scheme}://{host}/i{category}/index.xml', format: 'rss' },
  { key: 'category', main: '{scheme}://{host}/i{category}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/index.xml', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}/i{category}/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
])

export const exblog = {
  hosts,
  feeds: defineFeedUrls('exblog', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
